import { Url } from '../models/Url.js';
import { generateShortCode } from '../utils/codeGenerator.js';

/**
 * @desc    Create a new shortened URL
 * @route   POST /api/urls
 * @access  Public
 */
export const createUrl = async (req, res, next) => {
  try {
    const { originalUrl, customCode, title } = req.body;

    let shortCode = customCode;

    // Handle custom short code
    if (shortCode) {
      const existingUrl = await Url.findOne({ shortCode });
      if (existingUrl) {
        return res.status(409).json({
          success: false,
          message: `The custom short code '${shortCode}' is already taken. Please choose another one.`,
        });
      }
    } else {
      // Generate unique short code with collision handling
      let isUnique = false;
      let attempts = 0;
      const MAX_ATTEMPTS = 5;

      while (!isUnique && attempts < MAX_ATTEMPTS) {
        shortCode = generateShortCode(6);
        const existing = await Url.findOne({ shortCode });
        if (!existing) {
          isUnique = true;
        }
        attempts++;
      }

      if (!isUnique) {
        // Fallback to 7-character code if collision occurs repeatedly
        shortCode = generateShortCode(7);
      }
    }

    const newUrl = await Url.create({
      originalUrl,
      shortCode,
      title: title || '',
      clicks: 0,
    });

    res.status(201).json({
      success: true,
      message: 'URL shortened successfully',
      data: newUrl,
      shortUrl: newUrl.shortUrl,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get all shortened URLs (newest first)
 * @route   GET /api/urls
 * @access  Public
 */
export const getAllUrls = async (req, res, next) => {
  try {
    const urls = await Url.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: urls.length,
      data: urls,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get single URL info by shortCode
 * @route   GET /api/urls/:shortCode
 * @access  Public
 */
export const getUrlByCode = async (req, res, next) => {
  try {
    const { shortCode } = req.params;
    const url = await Url.findOne({ shortCode });

    if (!url) {
      return res.status(404).json({
        success: false,
        message: `Short URL with code '${shortCode}' was not found.`,
      });
    }

    res.status(200).json({
      success: true,
      data: url,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Redirect to original URL and increment click count
 * @route   GET /:shortCode OR GET /api/urls/:shortCode/redirect
 * @access  Public
 */
export const redirectUrl = async (req, res, next) => {
  try {
    const { shortCode } = req.params;

    // Atomically increment clicks and retrieve updated document
    const url = await Url.findOneAndUpdate(
      { shortCode },
      { $inc: { clicks: 1 } },
      { new: true }
    );

    if (!url) {
      // Check if client expects JSON or direct HTML
      if (req.accepts('html')) {
        return res.status(404).send(`
          <!DOCTYPE html>
          <html lang="en">
          <head>
            <meta charset="UTF-8" />
            <meta name="viewport" content="width=device-width, initial-scale=1.0" />
            <title>404 - Link Not Found | LinkForge</title>
            <style>
              body {
                background: #0b0f19;
                color: #f3f4f6;
                font-family: ui-sans-serif, system-ui, -apple-system, sans-serif;
                display: flex;
                flex-direction: column;
                align-items: center;
                justify-content: center;
                min-height: 100vh;
                margin: 0;
                padding: 20px;
                text-align: center;
              }
              .card {
                background: #111827;
                border: 1px solid #1f2937;
                border-radius: 16px;
                padding: 40px 30px;
                max-width: 480px;
                box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.5);
              }
              h1 { font-size: 2rem; margin-bottom: 0.5rem; color: #ef4444; }
              p { color: #9ca3af; margin-bottom: 1.5rem; line-height: 1.5; }
              a {
                display: inline-block;
                background: #6366f1;
                color: #ffffff;
                text-decoration: none;
                padding: 10px 24px;
                border-radius: 8px;
                font-weight: 500;
                transition: background 0.2s;
              }
              a:hover { background: #4f46e5; }
            </style>
          </head>
          <body>
            <div class="card">
              <h1>404 - Link Not Found</h1>
              <p>The short link <strong>/${shortCode}</strong> does not exist or has been deleted.</p>
              <a href="${process.env.CLIENT_URL || 'http://localhost:5173'}">Back to LinkForge</a>
            </div>
          </body>
          </html>
        `);
      }

      return res.status(404).json({
        success: false,
        message: `Short link code '${shortCode}' was not found.`,
      });
    }

    // Perform redirect to original URL
    return res.redirect(url.originalUrl);
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Delete a shortened URL by UUID ID or ShortCode
 * @route   DELETE /api/urls/:id
 * @access  Public
 */
export const deleteUrl = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!id || typeof id !== 'string') {
      return res.status(400).json({
        success: false,
        message: 'A valid URL record identifier or short code is required.',
      });
    }

    const trimmedId = id.trim();
    let url = null;

    // 1. Check if ID matches standard UUID pattern
    const isUuid = /^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/.test(trimmedId);

    if (isUuid) {
      url = await Url.findByIdAndDelete(trimmedId);
    }

    // 2. If not a UUID or not found by UUID, try deleting by shortCode
    if (!url) {
      url = await Url.findOneAndDelete({ shortCode: trimmedId });
    }

    // 3. Fallback: try finding by ID regardless
    if (!url) {
      url = await Url.findByIdAndDelete(trimmedId);
    }

    if (!url) {
      return res.status(404).json({
        success: false,
        message: 'URL record not found or already deleted.',
      });
    }

    res.status(200).json({
      success: true,
      message: 'URL deleted successfully',
      data: {
        id: url._id || url.id,
        shortCode: url.shortCode,
      },
    });
  } catch (error) {
    next(error);
  }
};
