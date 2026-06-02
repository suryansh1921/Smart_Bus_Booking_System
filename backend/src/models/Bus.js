import mongoose from 'mongoose';

const busSchema = new mongoose.Schema(
  {
    busName: { type: String, required: true, trim: true },
    busNumber: { type: String, required: true, unique: true, uppercase: true, trim: true },
    source: { type: String, required: true, index: true, trim: true },
    destination: { type: String, required: true, index: true, trim: true },
    departureTime: { type: String, required: true },
    arrivalTime: { type: String, required: true },
    price: { type: Number, required: true, min: 0, index: true },
    totalSeats: { type: Number, required: true, min: 1, max: 80 },
    busType: { type: String, enum: ['AC', 'Non-AC', 'Sleeper'], required: true, index: true },
    availableDates: [{ type: Date, required: true }],
    amenities: [{ type: String }],
    isActive: { type: Boolean, default: true }
  },
  { timestamps: true }
);

busSchema.index({ source: 1, destination: 1, busType: 1, price: 1 });

export default mongoose.model('Bus', busSchema);
