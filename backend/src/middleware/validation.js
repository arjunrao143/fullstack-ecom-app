import { body, validationResult } from 'express-validator';

export const validate = (req, res, next) => {
  const errors = validationResult(req);
  
  if (!errors.isEmpty()) {
    return res.status(400).json({
      message: 'Validation failed',
      errors: errors.array(),
    });
  }
  
  next();
};

export const registerValidation = [
  body('firstName').notEmpty().withMessage('First name is required').trim().isLength({ min: 2 }),
  body('lastName').optional().trim(),
  body('email').isEmail().withMessage('Please include a valid email').normalizeEmail(),
  body('password').isLength({ min: 6 }).withMessage('Password must be 6 or more characters'),
  body('phone').optional().matches(/^\d{10}$/).withMessage('Phone number must be exactly 10 digits'),
];

export const loginValidation = [
  body('email').isEmail().withMessage('Please include a valid email').normalizeEmail(),
  body('password').exists().withMessage('Password is required'),
];

export const productValidation = [
  body('name').notEmpty().withMessage('Product name is required'),
  body('price').isFloat({ min: 0 }).withMessage('Price must be a positive number'),
  body('description').notEmpty().withMessage('Description is required'),
  body('category').notEmpty().withMessage('Category is required'),
  body('countInStock').isInt({ min: 0 }).withMessage('Stock count must be a non-negative integer'),
  body('brand').notEmpty().withMessage('Brand is required'),
];
