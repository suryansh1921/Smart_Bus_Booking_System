import mongoose from 'mongoose';

const bookingSchema = new mongoose.Schema(
  {
    ticketNumber: { type: String, unique: true, required: true },
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    bus: { type: mongoose.Schema.Types.ObjectId, ref: 'Bus', required: true, index: true },
    travelDate: { type: Date, required: true, index: true },
    seats: [{ type: Number, required: true }],
    fare: { type: Number, required: true },
    status: {
      type: String,
      enum: ['reserved', 'confirmed', 'cancelled', 'failed'],
      default: 'reserved',
      index: true
    },
    paymentStatus: {
      type: String,
      enum: ['pending', 'paid', 'failed', 'refunded'],
      default: 'pending'
    },
    passengerName: { type: String, required: true },
    passengerPhone: { type: String, required: true }
  },
  { timestamps: true }
);

bookingSchema.index(
  { bus: 1, travelDate: 1, seats: 1 },
  { unique: true, partialFilterExpression: { status: { $in: ['reserved', 'confirmed'] } } }
);

export default mongoose.model('Booking', bookingSchema);
