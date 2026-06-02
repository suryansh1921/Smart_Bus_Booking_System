import crypto from 'crypto';
import mongoose from 'mongoose';
import Booking from '../models/Booking.js';
import Bus from '../models/Bus.js';
import { asyncHandler } from '../middleware/asyncHandler.js';

const dateRange = (date) => {
  const start = new Date(date);
  start.setHours(0, 0, 0, 0);
  const end = new Date(start);
  end.setDate(end.getDate() + 1);
  return { $gte: start, $lt: end };
};

const ticketNumber = () => `SBB-${Date.now()}-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;

export const createBooking = asyncHandler(async (req, res) => {
  const { busId, travelDate, seats, passengerName, passengerPhone } = req.body;
  const bus = await Bus.findById(busId);
  if (!bus || !bus.isActive) {
    const error = new Error('Bus not available');
    error.statusCode = 404;
    throw error;
  }

  const normalizedSeats = [...new Set(seats.map(Number))].sort((a, b) => a - b);
  if (normalizedSeats.some((seat) => seat < 1 || seat > bus.totalSeats)) {
    const error = new Error('Invalid seat selection');
    error.statusCode = 400;
    throw error;
  }

  const session = await mongoose.startSession();
  let booking;
  await session.withTransaction(async () => {
    const clash = await Booking.findOne({
      bus: busId,
      travelDate: dateRange(travelDate),
      seats: { $in: normalizedSeats },
      status: { $in: ['reserved', 'confirmed'] }
    }).session(session);

    if (clash) {
      const error = new Error('One or more seats were just booked');
      error.statusCode = 409;
      throw error;
    }

    [booking] = await Booking.create(
      [
        {
          ticketNumber: ticketNumber(),
          user: req.user._id,
          bus: busId,
          travelDate,
          seats: normalizedSeats,
          fare: bus.price * normalizedSeats.length,
          passengerName,
          passengerPhone
        }
      ],
      { session }
    );
  });
  session.endSession();

  res.status(201).json(await booking.populate('bus'));
});

export const getMyBookings = asyncHandler(async (req, res) => {
  const bookings = await Booking.find({ user: req.user._id }).populate('bus').sort({ createdAt: -1 });
  res.json(bookings);
});

export const getBooking = asyncHandler(async (req, res) => {
  const booking = await Booking.findById(req.params.id).populate('bus user');
  if (!booking || (req.user.role !== 'admin' && booking.user._id.toString() !== req.user._id.toString())) {
    const error = new Error('Booking not found');
    error.statusCode = 404;
    throw error;
  }
  res.json(booking);
});

export const cancelBooking = asyncHandler(async (req, res) => {
  const booking = await Booking.findById(req.params.id);
  if (!booking || (req.user.role !== 'admin' && booking.user.toString() !== req.user._id.toString())) {
    const error = new Error('Booking not found');
    error.statusCode = 404;
    throw error;
  }

  booking.status = 'cancelled';
  booking.paymentStatus = booking.paymentStatus === 'paid' ? 'refunded' : 'failed';
  await booking.save();
  res.json({ message: 'Booking cancelled', booking });
});
