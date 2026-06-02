import crypto from 'crypto';
import Booking from '../models/Booking.js';
import Payment from '../models/Payment.js';
import { asyncHandler } from '../middleware/asyncHandler.js';
import { markBookingPaid } from '../services/bookingService.js';

export const payForBooking = asyncHandler(async (req, res) => {
  const { bookingId, outcome = 'success' } = req.body;
  const booking = await Booking.findById(bookingId);
  if (!booking || booking.user.toString() !== req.user._id.toString()) {
    const error = new Error('Booking not found');
    error.statusCode = 404;
    throw error;
  }

  const status = outcome === 'success' ? 'success' : 'failed';
  const payment = await Payment.create({
    booking: booking._id,
    user: req.user._id,
    amount: booking.fare,
    provider: 'mock',
    transactionId: `MOCK-${crypto.randomBytes(8).toString('hex').toUpperCase()}`,
    status
  });

  if (status === 'success') {
    const confirmed = await markBookingPaid(booking._id);
    return res.status(201).json({ payment, booking: confirmed });
  }

  booking.status = 'failed';
  booking.paymentStatus = 'failed';
  await booking.save();
  res.status(201).json({ payment, booking });
});
