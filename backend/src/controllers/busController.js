import Bus from '../models/Bus.js';
import Booking from '../models/Booking.js';
import { asyncHandler } from '../middleware/asyncHandler.js';

const dateRange = (date) => {
  const start = new Date(date);
  start.setHours(0, 0, 0, 0);
  const end = new Date(start);
  end.setDate(end.getDate() + 1);
  return { $gte: start, $lt: end };
};

export const createBus = asyncHandler(async (req, res) => {
  const bus = await Bus.create(req.body);
  res.status(201).json(bus);
});

export const updateBus = asyncHandler(async (req, res) => {
  const bus = await Bus.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
  if (!bus) {
    const error = new Error('Bus not found');
    error.statusCode = 404;
    throw error;
  }
  res.json(bus);
});

export const deleteBus = asyncHandler(async (req, res) => {
  const bus = await Bus.findByIdAndUpdate(req.params.id, { isActive: false }, { new: true });
  if (!bus) {
    const error = new Error('Bus not found');
    error.statusCode = 404;
    throw error;
  }
  res.json({ message: 'Bus disabled', bus });
});

export const listBuses = asyncHandler(async (req, res) => {
  const { source, destination, date, busType, minPrice, maxPrice, departureFrom, departureTo } = req.query;
  const query = { isActive: true };

  if (source) query.source = new RegExp(`^${source}`, 'i');
  if (destination) query.destination = new RegExp(`^${destination}`, 'i');
  if (busType) query.busType = busType;
  if (date) query.availableDates = dateRange(date);
  if (minPrice || maxPrice) query.price = { ...(minPrice && { $gte: Number(minPrice) }), ...(maxPrice && { $lte: Number(maxPrice) }) };
  if (departureFrom || departureTo) query.departureTime = { ...(departureFrom && { $gte: departureFrom }), ...(departureTo && { $lte: departureTo }) };

  const buses = await Bus.find(query).sort({ departureTime: 1, price: 1 });
  res.json(buses);
});

export const getBus = asyncHandler(async (req, res) => {
  const bus = await Bus.findById(req.params.id);
  if (!bus) {
    const error = new Error('Bus not found');
    error.statusCode = 404;
    throw error;
  }
  res.json(bus);
});

export const getSeatAvailability = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { date } = req.query;
  const bus = await Bus.findById(id);
  if (!bus) {
    const error = new Error('Bus not found');
    error.statusCode = 404;
    throw error;
  }

  const bookings = await Booking.find({
    bus: id,
    travelDate: dateRange(date),
    status: { $in: ['reserved', 'confirmed'] }
  }).select('seats');

  const bookedSeats = bookings.flatMap((booking) => booking.seats);
  const seats = Array.from({ length: bus.totalSeats }, (_, index) => {
    const number = index + 1;
    return { number, status: bookedSeats.includes(number) ? 'booked' : 'available' };
  });

  res.json({ busId: id, travelDate: date, totalSeats: bus.totalSeats, bookedSeats, seats });
});
