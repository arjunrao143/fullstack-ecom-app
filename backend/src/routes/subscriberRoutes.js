import express from 'express';
import { subscribe, unsubscribe } from '../controllers/subscriberController.js';
import { body } from 'express-validator';
import { validate } from '../middleware/validation.js';

const router = express.Router();

const subscribeValidation = [
  body('email').isEmail().withMessage('Please include a valid email').normalizeEmail(),
];

router.post('/', subscribeValidation, validate, subscribe);
router.post('/unsubscribe', subscribeValidation, validate, unsubscribe);

export default router;
