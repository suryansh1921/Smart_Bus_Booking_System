import Booking from '../models/Booking.js';
import Bus from '../models/Bus.js';
import Payment from '../models/Payment.js';
import User from '../models/User.js';
import { asyncHandler } from '../middleware/asyncHandler.js';

export const getUsers = asyncHandler(async (_req, res) => {
  res.json(await User.find().select('-password').sort({ createdAt: -1 }));
});

export const getBookings = asyncHandler(async (_req, res) => {
  res.json(await Booking.find().populate('user bus').sort({ createdAt: -1 }));
});

export const getAnalytics = asyncHandler(async (_req, res) => {
  const [userCount, busCount, bookingCount, revenueAgg, statusAgg, dailyAgg] = await Promise.all([
    User.countDocuments({ role: 'user' }),
    Bus.countDocuments({ isActive: true }),
    Booking.countDocuments(),
    Payment.aggregate([{ $match: { status: 'success' } }, { $group: { _id: null, total: { $sum: '$amount' } } }]),
    Booking.aggregate([{ $group: { _id: '$status', count: { $sum: 1 } } }]),
    Booking.aggregate([
      { $group: { _id: { $dateToString: { format: '%Y-%m-%d', date: '$createdAt' } }, count: { $sum: 1 } } },
      { $sort: { _id: 1 } },
      { $limit: 14 }
    ])
  ]);

  res.json({
    totals: {
      users: userCount,
      buses: busCount,
      bookings: bookingCount,
      revenue: revenueAgg[0]?.total || 0
    },
    byStatus: statusAgg,
    dailyBookings: dailyAgg
  });
});
