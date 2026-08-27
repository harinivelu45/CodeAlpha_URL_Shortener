import { isValidCustomCode } from '../utils/codeGenerator.js';

/**
 * Validates and normalizes the target URL in the request body
 */
export const validateUrlInput = (req, res, next) => {
  let { originalUrl, customCode, title } = req.body;

  if (!originalUrl || typeof originalUrl !== 'string' || originalUrl.trim() === '') {
    return res.status(400).json({
      success: false,
      message: 'Please provide a valid destination URL.',
    });
  }

  let formattedUrl = originalUrl.trim();

  // Prepend https:// if protocol is missing
  if (!/^https?:\/\//i.test(formattedUrl)) {
    formattedUrl = `https://${formattedUrl}`;
  }

  try {
    const parsedUrl = new URL(formattedUrl);

    // Ensure valid protocol
    if (parsedUrl.protocol !== 'http:' && parsedUrl.protocol !== 'https:') {
      return res.status(400).json({
        success: false,
        message: 'URL must use HTTP or HTTPS protocol.',
      });
    }

    // Ensure valid hostname with at least one dot or valid localhost for local testing
    if (!parsedUrl.hostname || (!parsedUrl.hostname.includes('.') && parsedUrl.hostname !== 'localhost')) {
      return res.status(400).json({
        success: false,
        message: 'Invalid domain name format in URL.',
      });
    }

    // Validate custom code if provided
    if (customCode && customCode.trim() !== '') {
      const trimmedCode = customCode.trim();
      if (!isValidCustomCode(trimmedCode)) {
        return res.status(400).json({
          success: false,
          message: 'Custom code must be 3-30 characters long and contain only letters, numbers, hyphens, and underscores.',
        });
      }
      req.body.customCode = trimmedCode;
    } else {
      delete req.body.customCode;
    }

    // Attach normalized URL and default title
    req.body.originalUrl = parsedUrl.href;
    req.body.title = (title && typeof title === 'string' && title.trim()) 
      ? title.trim() 
      : parsedUrl.hostname.replace(/^www\./, '');

    next();
  } catch (err) {
    return res.status(400).json({
      success: false,
      message: 'Invalid URL format. Please check the URL and try again.',
      details: err.message,
    });
  }
};
