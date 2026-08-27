import { Url } from '../models/Url.js';

/**
 * @desc    Get aggregate analytics overview using Supabase PostgreSQL
 * @route   GET /api/analytics
 * @access  Public
 */
export const getAnalytics = async (req, res, next) => {
  try {
    const totalUrls = await Url.countDocuments();

    // Aggregate total clicks and calculate averages
    const aggregateData = await Url.aggregate();

    const totalClicks = aggregateData.length > 0 ? aggregateData[0].totalClicks : 0;
    const avgClicks = aggregateData.length > 0 ? Math.round(aggregateData[0].avgClicks * 10) / 10 : 0;
    const maxClicks = aggregateData.length > 0 ? aggregateData[0].maxClicks : 0;

    // Fetch top 5 most clicked links
    const topUrls = await Url.find()
      .sort({ clicks: -1, createdAt: -1 })
      .limit(5);

    // Fetch recent 5 shortened links
    const recentUrls = await Url.find()
      .sort({ createdAt: -1 })
      .limit(5);

    res.status(200).json({
      success: true,
      data: {
        totalUrls,
        totalClicks,
        avgClicks,
        maxClicks,
        topUrls,
        recentUrls,
      },
    });
  } catch (error) {
    next(error);
  }
};
