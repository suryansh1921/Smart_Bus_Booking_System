import express from 'express';
import { getAnalytics, getBookings, getUsers } from '../controllers/adminController.js';
import { authorize, protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.use(protect, authorize('admin'));
router.get('/users', getUsers);
router.get('/bookings', getBookings);
router.get('/analytics', getAnalytics);

export default router;
