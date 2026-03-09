import { useParams } from 'react-router-dom';
import { useState } from 'react';
import { useProduct } from '../../hooks/useProducts';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart, selectCartItems } from '../../features/cart/cartSlice';
import { Loader } from '../../components/common/Loader';
import { Button } from '../../components/common/Button';
import { ImageGallery } from '../../components/product/ImageGallery';
import { RatingStars } from '../../components/product/RatingStars';
import { ReviewSection } from '../../components/product/ReviewSection';
import { ProductBanner } from '../../components/product/ProductBanner';
import { ShoppingCart, Truck, Shield, RotateCcw, Tag } from 'lucide-react';
import toast from 'react-hot-toast';

export const ProductDetailPage = () => {
  const { id } = useParams();
  const { data: product, isLoading } = useProduct(id);
  const [quantity, setQuantity] = useState(1);
  const dispatch = useDispatch();
  const cartItems = useSelector(selectCartItems);

  const handleAddToCart = async () => {
    const existingItem = cartItems.find(item => item.product._id === product._id);
    
    if (existingItem) {
      toast.error('Item already in cart! Go to cart page to adjust quantity.', {
        icon: '⚠️',
        duration: 3000,
      });
    } else {
      try {
        await dispatch(addToCart({ productId: product._id, quantity })).unwrap();
        toast.success(`Added ${quantity} item(s) to cart!`, {
          icon: '✅',
        });
      } catch (error) {
        toast.error(error || 'Failed to add to cart', {
          icon: '❌',
        });
      }
    }
  };

  if (isLoading) return <Loader />;
  if (!product) return <div className="container mx-auto px-4 py-8">Product not found</div>;

  // Generate multiple images for gallery (using the same image with different parameters)
  const productImages = product.images?.length > 1 
    ? product.images 
    : [
        product.images[0],
        `${product.images[0]}?angle=1`,
        `${product.images[0]}?angle=2`,
        `${product.images[0]}?angle=3`,
      ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="container mx-auto px-4 py-6 md:py-10">
        {/* Promotional Banner */}
        <ProductBanner />

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 lg:gap-8">
          {/* Left Side - Image Gallery */}
          <div className="lg:col-span-3">
            <ImageGallery images={productImages} productName={product.name} />
          </div>

          {/* Right Side - Product Details */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8 sticky top-4 border border-gray-100">
              {/* Brand & Category */}
              <div className="flex items-center space-x-2 text-sm text-gray-600 mb-3">
                <span className="font-medium text-primary-600">{product.brand}</span>
                <span>•</span>
                <span>{product.category}</span>
              </div>

              {/* Product Name */}
              <h1 className="text-3xl font-bold text-gray-900 mb-4">{product.name}</h1>

              {/* Rating */}
              <div className="flex items-center space-x-3 mb-6">
                <RatingStars rating={product.rating} size="md" />
                <span className="text-gray-600">({product.numReviews} reviews)</span>
              </div>

              {/* Price */}
              <div className="mb-6">
                <div className="flex items-baseline space-x-3">
                  <span className="text-4xl font-bold text-primary-600">
                    ₹{product.price.toLocaleString('en-IN')}
                  </span>
                  {product.price > 500 && (
                    <span className="text-lg text-gray-500 line-through">
                      ₹{(product.price * 1.2).toLocaleString('en-IN')}
                    </span>
                  )}
                </div>
                {product.price > 500 && (
                  <p className="text-green-600 font-semibold mt-1">Save 20%</p>
                )}
              </div>

              {/* Description */}
              <p className="text-gray-700 mb-6 leading-relaxed">{product.description}</p>

              {/* Stock Info */}
              <div className="mb-6 p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-semibold text-gray-700">Availability:</span>
                  <span className={`font-semibold ${product.stock > 0 ? 'text-green-600' : 'text-red-600'}`}>
                    {product.stock > 0 ? `${product.stock} In Stock` : 'Out of Stock'}
                  </span>
                </div>
                {product.stock > 0 && product.stock < 10 && (
                  <p className="text-sm text-orange-600">⚠️ Only {product.stock} left - Order soon!</p>
                )}
              </div>

              {/* Quantity Selector */}
              {product.stock > 0 && (
                <div className="mb-6">
                  <label className="block font-semibold text-gray-700 mb-3">Quantity:</label>
                  <div className="flex items-center space-x-3">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="px-5 py-3 bg-gray-100 hover:bg-gray-200 rounded-xl font-bold text-xl transition-all hover:scale-105 shadow-sm"
                    >
                      −
                    </button>
                    <input
                      type="number"
                      min="1"
                      max={product.stock}
                      value={quantity}
                      onChange={(e) => setQuantity(Math.min(product.stock, Math.max(1, parseInt(e.target.value) || 1)))}
                      className="w-24 text-center px-4 py-3 border-2 border-gray-200 rounded-xl font-semibold text-lg focus:border-primary-500 focus:ring-2 focus:ring-primary-200 outline-none transition-all"
                    />
                    <button
                      onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                      className="px-5 py-3 bg-gray-100 hover:bg-gray-200 rounded-xl font-bold text-xl transition-all hover:scale-105 shadow-sm"
                    >
                      +
                    </button>
                  </div>
                </div>
              )}

              {/* Add to Cart Button */}
              <Button
                onClick={handleAddToCart}
                disabled={product.stock === 0}
                className="w-full flex items-center justify-center space-x-3 py-4 text-lg mb-6 shadow-lg hover:shadow-xl transition-all hover:scale-[1.02] rounded-xl font-semibold"
              >
                <ShoppingCart className="w-6 h-6" />
                <span>{product.stock > 0 ? 'Add to Cart' : 'Out of Stock'}</span>
              </Button>

              {/* Features */}
              <div className="border-t border-gray-200 pt-6 space-y-4">
                <div className="flex items-center space-x-3 text-gray-700 p-2 rounded-lg hover:bg-gray-50 transition-colors">
                  <div className="p-2 bg-primary-50 rounded-lg">
                    <Truck className="w-5 h-5 text-primary-600" />
                  </div>
                  <span className="text-sm font-medium">Free delivery on orders above ₹999</span>
                </div>
                <div className="flex items-center space-x-3 text-gray-700 p-2 rounded-lg hover:bg-gray-50 transition-colors">
                  <div className="p-2 bg-green-50 rounded-lg">
                    <RotateCcw className="w-5 h-5 text-green-600" />
                  </div>
                  <span className="text-sm font-medium">7 days easy return policy</span>
                </div>
                <div className="flex items-center space-x-3 text-gray-700 p-2 rounded-lg hover:bg-gray-50 transition-colors">
                  <div className="p-2 bg-blue-50 rounded-lg">
                    <Shield className="w-5 h-5 text-blue-600" />
                  </div>
                  <span className="text-sm font-medium">1 year warranty</span>
                </div>
                <div className="flex items-center space-x-3 text-gray-700 p-2 rounded-lg hover:bg-gray-50 transition-colors">
                  <div className="p-2 bg-orange-50 rounded-lg">
                    <Tag className="w-5 h-5 text-orange-600" />
                  </div>
                  <span className="text-sm font-medium">100% genuine products</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Reviews Section */}
        <ReviewSection product={product} />
      </div>
    </div>
  );
};
