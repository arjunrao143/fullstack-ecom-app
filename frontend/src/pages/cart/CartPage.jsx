import { useSelector, useDispatch } from 'react-redux';
import { useEffect, useCallback, useRef } from 'react';
import { Link } from 'react-router-dom';
import { selectCartItems, selectCartTotal, updateCartItem, removeFromCart, fetchCart } from '../../features/cart/cartSlice';
import { Trash2 } from 'lucide-react';
import { Button } from '../../components/common/Button';
import toast from 'react-hot-toast';

export const CartPage = () => {
  const cartItems = useSelector(selectCartItems);
  const cartTotal = useSelector(selectCartTotal);
  const dispatch = useDispatch();
  const debounceTimers = useRef({});

  // Fetch cart on mount
  useEffect(() => {
    dispatch(fetchCart());
  }, [dispatch]);

  // Debounced quantity update to reduce API calls
  const handleQuantityChange = useCallback(async (itemId, quantity) => {
    if (quantity > 0) {
      // Clear existing timer for this item
      if (debounceTimers.current[itemId]) {
        clearTimeout(debounceTimers.current[itemId]);
      }

      // Set new timer - only call API after 500ms of no changes
      debounceTimers.current[itemId] = setTimeout(async () => {
        try {
          await dispatch(updateCartItem({ itemId, quantity })).unwrap();
          toast.success('Quantity updated!');
        } catch (error) {
          toast.error(error || 'Failed to update quantity');
        }
      }, 500);
    }
  }, [dispatch]);


  const handleRemove = async (itemId) => {
    try {
      await dispatch(removeFromCart(itemId)).unwrap();
      toast.success('Item removed from cart!');
    } catch (error) {
      toast.error(error || 'Failed to remove item');
    }
  };

  if (cartItems.length === 0) {
    return (
      <div className="container mx-auto px-4 py-16 text-center animate-fade-in">
        <div className="max-w-md mx-auto">
          <div className="mb-6">
            <div className="w-32 h-32 mx-auto bg-gray-100 rounded-full flex items-center justify-center animate-scale-in">
              <svg className="w-16 h-16 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
            </div>
          </div>
          <h2 className="text-3xl font-bold mb-4 animate-slide-up">Your cart is empty</h2>
          <p className="text-gray-600 mb-8 animate-slide-up" style={{animationDelay: '0.1s'}}>
            Looks like you haven't added any items to your cart yet. Start shopping to fill it up!
          </p>
          <Link 
            to="/products" 
            className="btn-primary inline-block animate-scale-in"
            style={{animationDelay: '0.2s'}}
          >
            Start Shopping
          </Link>
        </div>
      </div>
    );
  }

  const tax = cartTotal * 0.1;
  const shipping = cartTotal > 100 ? 0 : 10;
  const total = cartTotal + tax + shipping;

  return (
    <div className="container mx-auto px-4 py-8 animate-fade-in">
      <h1 className="text-4xl font-bold mb-8 animate-slide-up">Shopping Cart</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2">
          {cartItems.map((item, index) => (
            <div 
              key={item._id} 
              className="card p-4 sm:p-6 mb-4 flex flex-col sm:flex-row items-center animate-scale-in hover:shadow-2xl transition-all duration-300"
              style={{animationDelay: `${index * 0.1}s`}}
            >
              <img
                src={item.product.images[0]}
                alt={item.product.name}
                loading="lazy"
                className="w-full sm:w-24 h-32 sm:h-24 object-cover rounded-lg"
              />
              <div className="flex-grow sm:ml-6 mt-4 sm:mt-0 w-full">
                <h3 className="font-semibold text-lg mb-1">{item.product.name}</h3>
                <p className="text-primary-600 font-bold text-xl">₹{item.price.toLocaleString('en-IN')}</p>
              </div>
              <div className="flex items-center space-x-4 w-full sm:w-auto mt-4 sm:mt-0 justify-between sm:justify-end">
                {/* Quantity Controls */}
                <div className="flex items-center border-2 border-gray-200 rounded-lg overflow-hidden">
                  <button
                    onClick={() => handleQuantityChange(item._id, item.quantity - 1)}
                    disabled={item.quantity <= 1}
                    className="px-4 py-2 text-gray-600 hover:bg-gray-100 active:bg-gray-200 transition-all disabled:opacity-50 disabled:cursor-not-allowed font-bold text-xl"
                  >
                    −
                  </button>
                  <span className="px-6 py-2 font-semibold min-w-[4rem] text-center border-x-2 border-gray-200">
                    {item.quantity}
                  </span>
                  <button
                    onClick={() => handleQuantityChange(item._id, item.quantity + 1)}
                    disabled={item.quantity >= item.product.stock}
                    className="px-4 py-2 text-gray-600 hover:bg-gray-100 active:bg-gray-200 transition-all disabled:opacity-50 disabled:cursor-not-allowed font-bold text-xl"
                  >
                    +
                  </button>
                </div>
                <button
                  onClick={() => handleRemove(item._id)}
                  className="text-red-600 hover:text-red-800 hover:bg-red-50 p-2 rounded-lg transition-all"
                  title="Remove item"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="card p-6 sticky top-20">
            <h3 className="text-xl font-bold mb-4">Order Summary</h3>
            <div className="space-y-2 mb-4">
              <div className="flex justify-between">
                <span>Subtotal:</span>
                <span>₹{cartTotal.toLocaleString('en-IN', {minimumFractionDigits: 2, maximumFractionDigits: 2})}</span>
              </div>
              <div className="flex justify-between">
                <span>Tax (10%):</span>
                <span>₹{tax.toLocaleString('en-IN', {minimumFractionDigits: 2, maximumFractionDigits: 2})}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping:</span>
                <span>₹{shipping.toLocaleString('en-IN', {minimumFractionDigits: 2, maximumFractionDigits: 2})}</span>
              </div>
              <div className="border-t pt-2 flex justify-between font-bold text-lg">
                <span>Total:</span>
                <span>₹{total.toLocaleString('en-IN', {minimumFractionDigits: 2, maximumFractionDigits: 2})}</span>
              </div>
            </div>
            <Link to="/checkout">
              <Button className="w-full">Proceed to Checkout</Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
