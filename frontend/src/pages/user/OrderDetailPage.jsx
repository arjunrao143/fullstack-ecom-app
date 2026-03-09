import { useParams, Link } from 'react-router-dom';
import { useOrder, useCancelOrder } from '../../hooks/useOrders';
import { Loader } from '../../components/common/Loader';
import { useState } from 'react';

export const OrderDetailPage = () => {
  const { id } = useParams();
  const { data: order, isLoading } = useOrder(id);
  const cancelOrder = useCancelOrder();
  const [showCancelConfirm, setShowCancelConfirm] = useState(false);

  const handleCancelOrder = () => {
    cancelOrder.mutate(id);
    setShowCancelConfirm(false);
  };

  if (isLoading) return <Loader />;

  if (!order) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Order Not Found</h1>
          <Link to="/orders" className="btn-primary">
            Back to Orders
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-6">
        <Link to="/orders" className="text-primary-600 hover:underline">
          ← Back to Orders
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Order Details */}
        <div className="lg:col-span-2 space-y-6">
          {/* Order Info */}
          <div className="card p-6">
            <h1 className="text-3xl font-bold mb-4">Order Details</h1>
            <div className="space-y-2 text-sm">
              <p className="text-gray-600">
                <span className="font-medium">Order ID:</span> {order._id}
              </p>
              <p className="text-gray-600">
                <span className="font-medium">Order Date:</span>{' '}
                {new Date(order.createdAt).toLocaleDateString('en-IN', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit',
                })}
              </p>
              <p>
                <span className="font-medium">Status:</span>{' '}
                <span
                  className={`px-3 py-1 rounded-full text-sm font-medium ${
                    order.status === 'delivered'
                      ? 'bg-green-100 text-green-800'
                      : order.status === 'shipped'
                      ? 'bg-blue-100 text-blue-800'
                      : order.status === 'processing'
                      ? 'bg-yellow-100 text-yellow-800'
                      : 'bg-gray-100 text-gray-800'
                  }`}
                >
                  {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                </span>
              </p>
            </div>
          </div>

          {/* Shipping Address */}
          <div className="card p-6">
            <h2 className="text-xl font-bold mb-4">Shipping Address</h2>
            <div className="text-gray-700">
              <p>{order.shippingAddress.street}</p>
              <p>
                {order.shippingAddress.city}, {order.shippingAddress.state}{' '}
                {order.shippingAddress.zipCode}
              </p>
              <p>{order.shippingAddress.country}</p>
              {order.shippingAddress.phone && (
                <p className="mt-1 text-sm text-gray-500">📞 {order.shippingAddress.phone}</p>
              )}
            </div>
          </div>

          {/* Payment Info */}
          <div className="card p-6">
            <h2 className="text-xl font-bold mb-4">Payment Information</h2>
            <div className="space-y-2">
              <p className="text-gray-700">
                <span className="font-medium">Method:</span>{' '}
                {order.paymentMethod === 'stripe' ? 'Credit Card (Stripe)' : 'Demo Payment'}
              </p>
              <p className="text-gray-700">
                <span className="font-medium">Status:</span>{' '}
                <span className={order.isPaid ? 'text-green-600 font-medium' : 'text-red-600'}>
                  {order.isPaid ? '✓ Paid' : 'Not Paid'}
                </span>
              </p>
              {order.isPaid && (
                <p className="text-gray-600 text-sm">
                  Paid on {new Date(order.paidAt).toLocaleDateString('en-IN')}
                </p>
              )}
            </div>
          </div>

          {/* Order Items */}
          <div className="card p-6">
            <h2 className="text-xl font-bold mb-4">Order Items</h2>
            <div className="space-y-4">
              {order.orderItems.map((item, index) => (
                <div key={index} className="flex items-center space-x-4 pb-4 border-b last:border-b-0">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-20 h-20 object-cover rounded"
                  />
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900">{item.name}</h3>
                    <p className="text-sm text-gray-600">Quantity: {item.quantity}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold">₹{item.price.toLocaleString('en-IN')}</p>
                    <p className="text-sm text-gray-600">
                      Total: ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="card p-6 sticky top-20">
            <h2 className="text-xl font-bold mb-4">Order Summary</h2>
            <div className="space-y-3">
              <div className="flex justify-between text-gray-700">
                <span>Items:</span>
                <span>₹{order.itemsPrice.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
              </div>
              <div className="flex justify-between text-gray-700">
                <span>Tax:</span>
                <span>₹{order.taxPrice.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
              </div>
              <div className="flex justify-between text-gray-700">
                <span>Shipping:</span>
                <span>
                  {order.shippingPrice === 0 ? (
                    <span className="text-green-600 font-medium">FREE</span>
                  ) : (
                    `₹${order.shippingPrice.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
                  )}
                </span>
              </div>
              <div className="border-t pt-3 flex justify-between font-bold text-lg">
                <span>Total:</span>
                <span className="text-primary-600">
                  ₹{order.totalPrice.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </span>
              </div>
            </div>

            {order.status === 'processing' && (
              <>
                <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                  <p className="text-sm text-blue-800">
                    <strong>Processing:</strong> Your order is being prepared for shipment.
                  </p>
                </div>
                
                {/* Cancel Order Button */}
                <button
                  onClick={() => setShowCancelConfirm(true)}
                  disabled={cancelOrder.isPending}
                  className="w-full mt-4 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
                >
                  {cancelOrder.isPending ? 'Cancelling...' : 'Cancel Order'}
                </button>
              </>
            )}

            {order.status === 'shipped' && (
              <div className="mt-6 p-4 bg-indigo-50 border border-indigo-200 rounded-lg">
                <p className="text-sm text-indigo-800">
                  <strong>Shipped:</strong> Your order is on its way!
                </p>
              </div>
            )}

            {order.status === 'delivered' && (
              <div className="mt-6 p-4 bg-green-50 border border-green-200 rounded-lg">
                <p className="text-sm text-green-800">
                  <strong>Delivered:</strong> Your order has been delivered. Thank you for shopping with us!
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Cancel Confirmation Modal */}
      {showCancelConfirm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-md w-full p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Cancel Order?</h3>
            <p className="text-gray-700 mb-6">
              Are you sure you want to cancel this order? This action cannot be undone. The order will be removed from your order history and product stock will be restored.
            </p>
            <div className="flex space-x-4">
              <button
                onClick={() => setShowCancelConfirm(false)}
                className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Keep Order
              </button>
              <button
                onClick={handleCancelOrder}
                disabled={cancelOrder.isPending}
                className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors disabled:bg-gray-400"
              >
                {cancelOrder.isPending ? 'Cancelling...' : 'Yes, Cancel'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
