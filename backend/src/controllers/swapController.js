import Booking from '../models/Booking.js';
import SeatSwapRequest from '../models/SeatSwapRequest.js';
import { asyncHandler } from '../middleware/asyncHandler.js';

export const createSwapRequest = asyncHandler(async (req, res) => {
  const { bookingId, targetBus, targetTravelDate, targetSeats, reason } = req.body;
  const booking = await Booking.findById(bookingId);
  if (!booking || booking.user.toString() !== req.user._id.toString()) {
    const error = new Error('Booking not found');
    error.statusCode = 404;
    throw error;
  }

  const request = await SeatSwapRequest.create({
    requester: req.user._id,
    booking,
    targetBus,
    targetTravelDate,
    targetSeats,
    reason
  });
  res.status(201).json(request);
});

export const listSwapRequests = asyncHandler(async (_req, res) => {
  const requests = await SeatSwapRequest.find().populate('requester booking targetBus').sort({ createdAt: -1 });
  res.json(requests);
});

export const decideSwapRequest = asyncHandler(async (req, res) => {
  const { status, adminNote } = req.body;
  const request = await SeatSwapRequest.findById(req.params.id);
  if (!request) {
    const error = new Error('Request not found');
    error.statusCode = 404;
    throw error;
  }

  request.status = status;
  request.adminNote = adminNote;
  await request.save();

  if (status === 'approved') {
    await Booking.findByIdAndUpdate(request.booking, {
      bus: request.targetBus,
      travelDate: request.targetTravelDate,
      seats: request.targetSeats
    });
  }

  res.json(request);
});
