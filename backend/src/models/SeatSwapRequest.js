import mongoose from 'mongoose';

const seatSwapRequestSchema = new mongoose.Schema(
  {
    requester: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    booking: { type: mongoose.Schema.Types.ObjectId, ref: 'Booking', required: true },
    targetBus: { type: mongoose.Schema.Types.ObjectId, ref: 'Bus', required: true },
    targetTravelDate: { type: Date, required: true },
    targetSeats: [{ type: Number, required: true }],
    reason: { type: String, maxlength: 500 },
    status: { type: String, enum: ['pending', 'approved', 'rejected'], default: 'pending' },
    adminNote: { type: String, maxlength: 500 }
  },
  { timestamps: true }
);

export default mongoose.model('SeatSwapRequest', seatSwapRequestSchema);
