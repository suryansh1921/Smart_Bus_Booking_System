import express from 'express';
import { body, query } from 'express-validator';
import { createBus, deleteBus, getBus, getSeatAvailability, listBuses, updateBus } from '../controllers/busController.js';
import { authorize, protect } from '../middleware/authMiddleware.js';
import { validate } from '../middleware/validate.js';

const router = express.Router();

const busRules = (optional = false) => {
  const wrap = (rule) => (optional ? rule.optional() : rule);
  return [
    wrap(body('busName').notEmpty().withMessage('Bus name is required')),
    wrap(body('busNumber').notEmpty().withMessage('Bus number is required')),
    wrap(body('source').notEmpty().withMessage('Source is required')),
    wrap(body('destination').notEmpty().withMessage('Destination is required')),
    wrap(body('departureTime').matches(/^\d{2}:\d{2}$/).withMessage('Departure time must be HH:mm')),
    wrap(body('arrivalTime').matches(/^\d{2}:\d{2}$/).withMessage('Arrival time must be HH:mm')),
    wrap(body('price').isFloat({ min: 0 }).withMessage('Price must be positive')),
    wrap(body('totalSeats').isInt({ min: 1, max: 80 }).withMessage('Total seats must be 1-80')),
    wrap(body('busType').isIn(['AC', 'Non-AC', 'Sleeper']).withMessage('Invalid bus type')),
    wrap(body('availableDates').isArray({ min: 1 }).withMessage('At least one date is required'))
  ];
};

router.get(
  '/',
  [
    query('minPrice').optional().isFloat({ min: 0 }),
    query('maxPrice').optional().isFloat({ min: 0 }),
    query('busType').optional().isIn(['AC', 'Non-AC', 'Sleeper'])
  ],
  validate,
  listBuses
);
router.get('/:id', getBus);
router.get('/:id/seats', query('date').isISO8601().withMessage('Valid date is required'), validate, getSeatAvailability);
router.post('/', protect, authorize('admin'), busRules(), validate, createBus);
router.put('/:id', protect, authorize('admin'), busRules(true), validate, updateBus);
router.delete('/:id', protect, authorize('admin'), deleteBus);

export default router;
