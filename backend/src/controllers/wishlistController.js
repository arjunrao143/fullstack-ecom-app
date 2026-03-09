import Wishlist from '../models/Wishlist.js';
import Product from '../models/Product.js';

// @desc    Get user wishlist
// @route   GET /api/wishlist
// @access  Private
export const getWishlist = async (req, res) => {
  try {
    let wishlist = await Wishlist.findOne({ user: req.user.id }).populate('items.product');

    if (!wishlist) {
      // Create empty wishlist if not exists
      wishlist = await Wishlist.create({
        user: req.user.id,
        items: [],
      });
    }

    // Filter out null products (in case product was deleted)
    wishlist.items = wishlist.items.filter(item => item.product !== null);

    res.status(200).json({
      success: true,
      count: wishlist.items.length,
      data: wishlist.items,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server Error',
      error: error.message,
    });
  }
};

// @desc    Add item to wishlist
// @route   POST /api/wishlist
// @access  Private
export const addToWishlist = async (req, res) => {
  try {
    const { productId } = req.body;

    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found',
      });
    }

    let wishlist = await Wishlist.findOne({ user: req.user.id });

    if (!wishlist) {
      wishlist = await Wishlist.create({
        user: req.user.id,
        items: [{ product: productId }],
      });
    } else {
      // Check if product already exists
      const alreadyExists = wishlist.items.find(
        (item) => item.product.toString() === productId
      );

      if (alreadyExists) {
        return res.status(400).json({
          success: false,
          message: 'Product already in wishlist',
        });
      }

      wishlist.items.push({ product: productId });
      await wishlist.save();
    }

    // Populate for response
    await wishlist.populate('items.product');

    res.status(200).json({
      success: true,
      message: 'Product added to wishlist',
      count: wishlist.items.length,
      data: wishlist.items,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server Error',
      error: error.message,
    });
  }
};

// @desc    Remove item from wishlist
// @route   DELETE /api/wishlist/:productId
// @access  Private
export const removeFromWishlist = async (req, res) => {
  try {
    const wishlist = await Wishlist.findOne({ user: req.user.id });

    if (!wishlist) {
      return res.status(404).json({
        success: false,
        message: 'Wishlist not found',
      });
    }

    wishlist.items = wishlist.items.filter(
      (item) => item.product.toString() !== req.params.productId
    );

    await wishlist.save();
    await wishlist.populate('items.product');

    res.status(200).json({
      success: true,
      message: 'Product removed from wishlist',
      count: wishlist.items.length,
      data: wishlist.items,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server Error',
      error: error.message,
    });
  }
};
