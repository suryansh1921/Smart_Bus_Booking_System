import express from 'express';
import { body } from 'express-validator';
import { payForBooking } from '../controllers/paymentController.js';
import { protect } from '../middleware/authMiddleware.js';
import { validate } from '../middleware/validate.js';

const router = express.Router();

router.post(
  '/mock',
  protect,
  [body('bookingId').isMongoId().withMessage('Valid booking id is required'), body('outcome').optional().isIn(['success', 'failed'])],
  validate,
  payForBooking
);

export default router;
