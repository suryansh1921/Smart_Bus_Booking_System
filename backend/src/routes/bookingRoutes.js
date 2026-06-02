import express from 'express';
import { body } from 'express-validator';
import { cancelBooking, createBooking, getBooking, getMyBookings } from '../controllers/bookingController.js';
import { protect } from '../middleware/authMiddleware.js';
import { validate } from '../middleware/validate.js';

const router = express.Router();

router.use(protect);
router.post(
  '/',
  [
    body('busId').isMongoId().withMessage('Valid bus id is required'),
    body('travelDate').isISO8601().withMessage('Valid travel date is required'),
    body('seats').isArray({ min: 1 }).withMessage('Select at least one seat'),
    body('passengerName').notEmpty().withMessage('Passenger name is required'),
    body('passengerPhone').notEmpty().withMessage('Passenger phone is required')
  ],
  validate,
  createBooking
);
router.get('/me', getMyBookings);
router.patch('/:id/cancel', cancelBooking);
router.get('/:id', getBooking);

export default router;
