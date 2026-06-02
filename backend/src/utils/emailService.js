import nodemailer from 'nodemailer';

export const sendBookingEmail = async ({ to, booking }) => {
  if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
    console.log(`Email skipped. Ticket ${booking.ticketNumber} would be sent to ${to}.`);
    return;
  }

  const transporter = nodemailer.createTransport({
    host: process.env.EMAIL_HOST,
    port: Number(process.env.EMAIL_PORT || 587),
    secure: false,
    auth: { user: process.env.EMAIL_USER, pass: process.env.EMAIL_PASS }
  });

  await transporter.sendMail({
    from: process.env.EMAIL_FROM,
    to,
    subject: `Booking confirmed: ${booking.ticketNumber}`,
    html: `<h2>Booking Confirmed</h2><p>Ticket: ${booking.ticketNumber}</p><p>Seats: ${booking.seats.join(', ')}</p>`
  });
};
