import dotenv from 'dotenv';
import mongoose from 'mongoose';
import connectDB from '../config/db.js';
import Booking from '../models/Booking.js';
import Bus from '../models/Bus.js';
import Payment from '../models/Payment.js';
import SeatSwapRequest from '../models/SeatSwapRequest.js';
import User from '../models/User.js';

dotenv.config();

const daysFromNow = (days) => {
  const date = new Date();
  date.setDate(date.getDate() + days);
  date.setHours(0, 0, 0, 0);
  return date;
};

const buses = [
  {
    busName: 'Metro Swift Express',
    busNumber: 'SBB-101',
    source: 'Mumbai',
    destination: 'Pune',
    departureTime: '07:30',
    arrivalTime: '11:00',
    price: 650,
    totalSeats: 36,
    busType: 'AC',
    amenities: ['WiFi', 'Charging', 'Water'],
    availableDates: [daysFromNow(1), daysFromNow(2), daysFromNow(3)]
  },
  {
    busName: 'Nightline Sleeper',
    busNumber: 'SBB-202',
    source: 'Bengaluru',
    destination: 'Hyderabad',
    departureTime: '21:45',
    arrivalTime: '06:30',
    price: 1250,
    totalSeats: 30,
    busType: 'Sleeper',
    amenities: ['Blanket', 'Charging', 'Reading light'],
    availableDates: [daysFromNow(1), daysFromNow(4), daysFromNow(5)]
  },
  {
    busName: 'Coastal Connect',
    busNumber: 'SBB-303',
    source: 'Chennai',
    destination: 'Coimbatore',
    departureTime: '14:00',
    arrivalTime: '21:15',
    price: 820,
    totalSeats: 40,
    busType: 'Non-AC',
    amenities: ['Water', 'Emergency support'],
    availableDates: [daysFromNow(2), daysFromNow(3), daysFromNow(6)]
  }
];

const run = async () => {
  await connectDB();
  await Promise.all([Booking.deleteMany(), Payment.deleteMany(), SeatSwapRequest.deleteMany(), Bus.deleteMany(), User.deleteMany()]);

  await User.create([
    { name: 'Admin User', email: 'admin@smartbus.dev', phone: '9000000001', password: 'admin123', role: 'admin' },
    { name: 'Demo Passenger', email: 'user@smartbus.dev', phone: '9000000002', password: 'user123', role: 'user' }
  ]);
  await Bus.insertMany(buses);

  console.log('Seed complete');
  await mongoose.disconnect();
};

run().catch((error) => {
  console.error(error);
  process.exit(1);
});
