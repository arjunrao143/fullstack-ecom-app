import { useSelector } from 'react-redux';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { selectCartItems, selectCartTotal } from '../../features/cart/cartSlice';
import { selectCurrentUser } from '../../features/auth/authSlice';
import { useCreateOrder } from '../../hooks/useOrders';
import { Input } from '../../components/common/Input';
import { Button } from '../../components/common/Button';
import { Navigate } from 'react-router-dom';
import { AlertCircle } from 'lucide-react';

const checkoutSchema = z.object({
  street: z.string().min(5, 'Street address is required (min 5 chars)'),
  city: z.string().min(2, 'City is required'),
  state: z.string().min(2, 'State is required'),
  zipCode: z.string().min(5, 'Valid Zip Code is required').regex(/^\d{5,6}(-\d{4})?$/, 'Invalid Zip Code format'),
  country: z.string().min(2, 'Country is required'),
  phone: z.string().regex(/^\d{10}$/, 'Phone number must be exactly 10 digits').optional().or(z.literal('')),
});

export const CheckoutPage = () => {
  const cartItems = useSelector(selectCartItems);
  const cartTotal = useSelector(selectCartTotal);
  const user = useSelector(selectCurrentUser);
  const createOrder = useCreateOrder();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      street: '',
      city: '',
      state: '',
      zipCode: '',
      country: '',
      phone: user?.phone || '',
    },
  });

  if (cartItems.length === 0) {
    return <Navigate to="/cart" replace />;
  }

  const tax = cartTotal * 0.1;
  const shipping = cartTotal > 100 ? 0 : 10;
  const total = cartTotal + tax + shipping;

  const onSubmit = (data) => {
    createOrder.mutate({
      shippingAddress: data,
      paymentMethodId: 'pm_card_visa', // Test payment method
    });
  };

  return (
    <div className="container mx-auto px-4 py-8 animate-fade-in">
      <h1 className="text-4xl font-bold mb-8">Checkout</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Shipping Form */}
        <div className="lg:col-span-2">
          <div className="card p-6">
            <h2 className="text-2xl font-bold mb-6">Shipping Address</h2>
            <form onSubmit={handleSubmit(onSubmit)}>
              <div className="mb-4">
                <Input
                  label="Street Address"
                  {...register('street')}
                  className={errors.street ? 'input-error' : ''}
                  placeholder="123 Main St"
                />
                {errors.street && (
                  <div className="text-red-600 text-sm mt-1 flex items-center">
                    <AlertCircle className="w-4 h-4 mr-1" />
                    {errors.street.message}
                  </div>
                )}
              </div>
              
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <Input
                    label="City"
                    {...register('city')}
                    className={errors.city ? 'input-error' : ''}
                    placeholder="City"
                  />
                  {errors.city && (
                    <div className="text-red-600 text-sm mt-1 flex items-center">
                      <AlertCircle className="w-4 h-4 mr-1" />
                      {errors.city.message}
                    </div>
                  )}
                </div>
                <div>
                  <Input
                    label="State"
                    {...register('state')}
                    className={errors.state ? 'input-error' : ''}
                    placeholder="State"
                  />
                  {errors.state && (
                    <div className="text-red-600 text-sm mt-1 flex items-center">
                      <AlertCircle className="w-4 h-4 mr-1" />
                      {errors.state.message}
                    </div>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <Input
                    label="Zip Code"
                    {...register('zipCode')}
                    className={errors.zipCode ? 'input-error' : ''}
                    placeholder="10001"
                  />
                  {errors.zipCode && (
                    <div className="text-red-600 text-sm mt-1 flex items-center">
                      <AlertCircle className="w-4 h-4 mr-1" />
                      {errors.zipCode.message}
                    </div>
                  )}
                </div>
                <div>
                  <Input
                    label="Country"
                    {...register('country')}
                    className={errors.country ? 'input-error' : ''}
                    placeholder="Country"
                  />
                  {errors.country && (
                    <div className="text-red-600 text-sm mt-1 flex items-center">
                      <AlertCircle className="w-4 h-4 mr-1" />
                      {errors.country.message}
                    </div>
                  )}
                </div>
              </div>

              <div className="mb-6">
                <Input
                  label="Contact Phone Number"
                  type="tel"
                  {...register('phone')}
                  className={errors.phone ? 'input-error' : ''}
                  placeholder="+91 98765 43210"
                />
                {errors.phone && (
                  <div className="text-red-600 text-sm mt-1 flex items-center">
                    <AlertCircle className="w-4 h-4 mr-1" />
                    {errors.phone.message}
                  </div>
                )}
              </div>

              <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded">
                <p className="text-sm text-yellow-800">
                  <strong>Demo Mode:</strong> This is a demo checkout. Use test card: 4242 4242 4242 4242
                </p>
              </div>

              <Button type="submit" className="w-full mt-6" disabled={createOrder.isPending}>
                {createOrder.isPending ? 'Processing...' : 'Place Order'}
              </Button>
            </form>
          </div>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="card p-6 sticky top-20">
            <h3 className="text-xl font-bold mb-4">Order Summary</h3>
            <div className="space-y-2 mb-4">
              {cartItems.map((item) => (
                <div key={item.product._id} className="flex justify-between text-sm">
                  <span>{item.product.name} x {item.quantity}</span>
                  <span>₹{(item.price * item.quantity).toLocaleString('en-IN', {minimumFractionDigits: 2, maximumFractionDigits: 2})}</span>
                </div>
              ))}
            </div>
            <div className="border-t pt-4 space-y-2">
              <div className="flex justify-between">
                <span>Subtotal:</span>
                <span>₹{cartTotal.toLocaleString('en-IN', {minimumFractionDigits: 2, maximumFractionDigits: 2})}</span>
              </div>
              <div className="flex justify-between">
                <span>Tax:</span>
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
          </div>
        </div>
      </div>
    </div>
  );
};
