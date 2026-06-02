import Booking from '../models/Booking.js';
import { sendBookingEmail } from '../utils/emailService.js';

export const markBookingPaid = async (bookingId) => {
  const booking = await Booking.findByIdAndUpdate(
    bookingId,
    { status: 'confirmed', paymentStatus: 'paid' },
    { new: true }
  ).populate('bus user');

  if (booking) await sendBookingEmail({ to: booking.user.email, booking });
  return booking;
};
