import { Link } from 'react-router-dom';
import { memo } from 'react';
import { ShoppingCart, Heart } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart, selectCartItems } from '../../features/cart/cartSlice';
import { addToWishlist, removeFromWishlist } from '../../features/wishlist/wishlistSlice';
import toast from 'react-hot-toast';

const ProductCardComponent = ({ product, priority = false }) => {
  const dispatch = useDispatch();
  const cartItems = useSelector(selectCartItems);

  const { isAuthenticated } = useSelector((state) => state.auth);
  const wishlistItems = useSelector((state) => state.wishlist.items);
  const isWishlisted = wishlistItems.some((item) => item.product._id === product._id);

  const handleWishlistToggle = (e) => {
    e.preventDefault();
    e.stopPropagation();

    if (!isAuthenticated) {
      toast.error('Please login to use wishlist');
      return;
    }

    if (isWishlisted) {
      dispatch(removeFromWishlist(product._id));
      toast.success('Removed from wishlist');
    } else {
      dispatch(addToWishlist(product._id));
      toast.success('Added to wishlist');
    }
  };

  const handleAddToCart = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    const existingItem = cartItems.find(item => item.product._id === product._id);
    
    if (existingItem) {
      // Item already in cart - show warning
      toast.error('Item already in cart! Go to cart page to adjust quantity.', {
        icon: '⚠️',
        duration: 3000,
      });
    } else {
      // New item - add to cart
      try {
        await dispatch(addToCart({ productId: product._id, quantity: 1 })).unwrap();
        toast.success('Added to cart!', {
          icon: '✅',
        });
      } catch (error) {
        toast.error(error || 'Failed to add to cart', {
          icon: '❌',
        });
      }
    }
  };

  return (
    <div className="card h-full flex flex-col overflow-hidden group">
      <Link to={`/products/${product._id}`}>
        <div className="relative overflow-hidden h-64 bg-gray-100">
          <img
            src={product.images[0]}
            alt={product.name}
            loading={priority ? "eager" : "lazy"}
            fetchpriority={priority ? "high" : "auto"}
            width="400"
            height="300"
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
          />
          {product.featured && (
            <span className="absolute top-2 left-2 bg-primary-600 text-white px-3 py-1 rounded-full text-sm z-10">
              Featured
            </span>
          )}
          <button
            onClick={handleWishlistToggle}
            className="absolute top-2 right-2 p-2 rounded-full bg-white/80 hover:bg-white text-gray-600 hover:text-red-500 transition-all shadow-sm z-10"
            aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
          >
            <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-red-500 text-red-500' : ''}`} />
          </button>
        </div>
      </Link>
      <div className="p-4 flex-grow flex flex-col">
        <Link to={`/products/${product._id}`}>
          <h3 className="font-semibold text-lg mb-2 hover:text-primary-600 transition">
            {product.name}
          </h3>
        </Link>
        <p className="text-gray-600 text-sm mb-2 line-clamp-2">{product.description}</p>
        <div className="flex items-center justify-between mb-3">
          <span className="text-2xl font-bold text-primary-600">₹{product.price.toLocaleString('en-IN')}</span>
          <div className="flex items-center">
            <span className="text-yellow-500">★</span>
            <span className="ml-1 text-sm text-gray-600">
              {product.rating} ({product.numReviews})
            </span>
          </div>
        </div>
        <button
          onClick={handleAddToCart}
          disabled={product.stock === 0}
          className="w-full btn-primary flex items-center justify-center space-x-2"
        >
          <ShoppingCart className="w-5 h-5" />
          <span>{product.stock > 0 ? 'Add to Cart' : 'Out of Stock'}</span>
        </button>
      </div>
    </div>
  );
};

// Memoize to prevent unnecessary re-renders
export const ProductCard = memo(ProductCardComponent);
