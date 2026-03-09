import mongoose from 'mongoose';

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Please provide product name'],
      trim: true,
    },
    description: {
      type: String,
      required: [true, 'Please provide product description'],
    },
    price: {
      type: Number,
      required: [true, 'Please provide product price'],
      min: 0,
    },
    category: {
      type: String,
      required: [true, 'Please provide product category'],
      enum: [
        'Automotive',
        'Baby Products',
        'Bags & Luggage',
        'Beauty & Personal Care',
        'Books',
        'Clothing',
        'Electronics',
        'Health & Wellness',
        'Home & Kitchen',
        'Musical Instruments',
        'Office Products',
        'Outdoor & Garden',
        'Pet Supplies',
        'Sports & Fitness',
        'Toys & Games',
        'Other'
      ],
    },
    stock: {
      type: Number,
      required: true,
      min: 0,
      default: 0,
    },
    images: [
      {
        type: String,
        required: true,
      },
    ],
    rating: {
      type: Number,
      default: 0,
      min: 0,
      max: 5,
    },
    numReviews: {
      type: Number,
      default: 0,
    },
    brand: {
      type: String,
    },
    featured: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

// Indexes for performance optimization
productSchema.index({ name: 'text', description: 'text' }); // Existing search index
productSchema.index({ category: 1 }); // Fast category filtering
productSchema.index({ featured: 1 }); // Fast featured products query
productSchema.index({ price: 1 }); // Fast price sorting
productSchema.index({ category: 1, price: 1 }); // Compound index for category + price filters

const Product = mongoose.model('Product', productSchema);

export default Product;
