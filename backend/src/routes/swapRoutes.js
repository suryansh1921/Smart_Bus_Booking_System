import express from 'express';
import { body } from 'express-validator';
import { createSwapRequest, decideSwapRequest, listSwapRequests } from '../controllers/swapController.js';
import { authorize, protect } from '../middleware/authMiddleware.js';
import { validate } from '../middleware/validate.js';

const router = express.Router();

router.post(
  '/',
  protect,
  [
    body('bookingId').isMongoId(),
    body('targetBus').isMongoId(),
    body('targetTravelDate').isISO8601(),
    body('targetSeats').isArray({ min: 1 })
  ],
  validate,
  createSwapRequest
);
router.get('/', protect, authorize('admin'), listSwapRequests);
router.patch('/:id/decision', protect, authorize('admin'), [body('status').isIn(['approved', 'rejected'])], validate, decideSwapRequest);

export default router;
