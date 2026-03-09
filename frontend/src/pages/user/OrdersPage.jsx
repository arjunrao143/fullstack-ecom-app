import { Link } from 'react-router-dom';
import { useOrders } from '../../hooks/useOrders';
import { Loader } from '../../components/common/Loader';

export const OrdersPage = () => {
  const { data: orders, isLoading } = useOrders();

  if (isLoading) return <Loader />;

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8">My Orders</h1>

      {orders?.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-gray-600 mb-4">You haven't placed any orders yet</p>
          <Link to="/products" className="btn-primary">
            Start Shopping
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {orders?.map((order) => (
            <div key={order._id} className="card p-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <p className="text-sm text-gray-600">Order #{order._id}</p>
                  <p className="text-sm text-gray-600">
                    {new Date(order.createdAt).toLocaleDateString()}
                  </p>
                </div>
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                  order.status === 'delivered' ? 'bg-green-100 text-green-800' :
                  order.status === 'shipped' ? 'bg-blue-100 text-blue-800' :
                  order.status === 'processing' ? 'bg-yellow-100 text-yellow-800' :
                  'bg-gray-100 text-gray-800'
                }`}>
                  {order.status}
                </span>
              </div>
              <div className="mb-4">
                {order.orderItems.slice(0, 3).map((item, index) => (
                  <p key={index} className="text-sm text-gray-700">
                    {item.name} x {item.quantity}
                  </p>
                ))}
                {order.orderItems.length > 3 && (
                  <p className="text-sm text-gray-600">
                    +{order.orderItems.length - 3} more items
                  </p>
                )}
              </div>
              <div className="flex justify-between items-center">
                <p className="font-bold text-lg">₹{order.totalPrice.toLocaleString('en-IN', {minimumFractionDigits: 2, maximumFractionDigits: 2})}</p>
                <Link to={`/orders/${order._id}`} className="text-primary-600 hover:underline">
                  View Details
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
