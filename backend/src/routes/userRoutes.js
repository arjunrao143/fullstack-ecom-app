import express from 'express';
import {
  getUserProfile,
  updateUserProfile,
  updatePreferences,
  changePassword,
  deleteAccount,
  addShippingAddress,
  updateShippingAddress,
  deleteShippingAddress,
} from '../controllers/userController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.route('/profile')
  .get(protect, getUserProfile)
  .put(protect, updateUserProfile)
  .delete(protect, deleteAccount);

router.put('/preferences', protect, updatePreferences);
router.put('/change-password', protect, changePassword);

router.route('/addresses')
  .post(protect, addShippingAddress);

router.route('/addresses/:addressId')
  .put(protect, updateShippingAddress)
  .delete(protect, deleteShippingAddress);

export default router;
