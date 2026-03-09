import mongoose from 'mongoose';

const cartSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    items: [
      {
        product: {
          type: mongoose.Schema.Types.ObjectId,
          ref: 'Product',
          required: true,
        },
        name: {
          type: String,
          required: true,
        },
        quantity: {
          type: Number,
          required: true,
          min: 1,
          default: 1,
        },
        price: {
          type: Number,
          required: true,
        },
        itemTotal: {
          type: Number,
          required: true,
        },
      },
    ],
  },
  {
    timestamps: true,
  }
);

// Add index for faster user cart lookups
cartSchema.index({ user: 1 });

// Calculate cart total
cartSchema.virtual('total').get(function () {
  return this.items.reduce((total, item) => total + item.price * item.quantity, 0);
});

const Cart = mongoose.model('Cart', cartSchema);

export default Cart;
