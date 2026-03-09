import express from 'express';
import {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
  getFeaturedProducts,
} from '../controllers/productController.js';
import { protect, admin } from '../middleware/auth.js';
import { validate, productValidation } from '../middleware/validation.js';

const router = express.Router();

router.route('/')
  .get(getProducts)
  .post(protect, admin, productValidation, validate, createProduct);

router.get('/featured', getFeaturedProducts);

router.route('/:id')
  .get(getProductById)
  .put(protect, admin, productValidation, validate, updateProduct)
  .delete(protect, admin, deleteProduct);

export default router;
