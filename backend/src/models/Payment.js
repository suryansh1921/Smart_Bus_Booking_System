import mongoose from 'mongoose';

const paymentSchema = new mongoose.Schema(
  {
    booking: { type: mongoose.Schema.Types.ObjectId, ref: 'Booking', required: true, unique: true },
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    amount: { type: Number, required: true },
    provider: { type: String, enum: ['mock', 'stripe'], default: 'mock' },
    transactionId: { type: String, required: true },
    status: { type: String, enum: ['success', 'failed', 'refunded'], required: true }
  },
  { timestamps: true }
);

export default mongoose.model('Payment', paymentSchema);
