import express from 'express';
import {
  createOrder,
  getMyOrders,
  getOrderById,
  updateOrderStatus,
  getAllOrders,
  cancelOrder,
} from '../controllers/orderController.js';
import { protect, admin } from '../middleware/auth.js';

const router = express.Router();

router.route('/')
  .post(protect, createOrder)
  .get(protect, getMyOrders);

router.get('/all', protect, admin, getAllOrders);

router.route('/:id')
  .get(protect, getOrderById)
  .delete(protect, cancelOrder);

router.put('/:id/status', protect, admin, updateOrderStatus);

export default router;
