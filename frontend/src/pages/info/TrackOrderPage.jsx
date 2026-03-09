import { useState } from 'react';
import { Search, Package, Truck, CheckCircle, Clock, MapPin } from 'lucide-react';
import toast from 'react-hot-toast';

const MOCK_ORDER = {
  id: 'SH-2026-00123',
  product: 'Wireless Bluetooth Headphones',
  status: 'Out for Delivery',
  estimatedDelivery: 'Today, Feb 18, 2026',
  steps: [
    { label: 'Order Placed', date: 'Feb 15, 2026 – 10:30 AM', done: true, icon: <Package className="w-5 h-5" /> },
    { label: 'Order Confirmed', date: 'Feb 15, 2026 – 11:00 AM', done: true, icon: <CheckCircle className="w-5 h-5" /> },
    { label: 'Dispatched from Warehouse', date: 'Feb 16, 2026 – 9:00 AM', done: true, icon: <Truck className="w-5 h-5" /> },
    { label: 'Arrived at Local Hub', date: 'Feb 17, 2026 – 7:00 PM', done: true, icon: <MapPin className="w-5 h-5" /> },
    { label: 'Out for Delivery', date: 'Feb 18, 2026 – 8:30 AM', done: true, icon: <Truck className="w-5 h-5" /> },
    { label: 'Delivered', date: 'Expected by 8:00 PM', done: false, icon: <CheckCircle className="w-5 h-5" /> },
  ],
};

export const TrackOrderPage = () => {
  const [orderId, setOrderId] = useState('');
  const [tracked, setTracked] = useState(false);

  const handleTrack = (e) => {
    e.preventDefault();
    if (!orderId.trim()) {
      toast.error('Please enter your Order ID.');
      return;
    }
    setTracked(true);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero */}
      <div className="bg-gradient-to-r from-primary-600 to-primary-800 text-white py-16 px-4 text-center">
        <Truck className="w-12 h-12 mx-auto mb-4 text-primary-200" />
        <h1 className="text-4xl font-bold mb-3">Track Your Order</h1>
        <p className="text-primary-100 text-lg max-w-xl mx-auto">
          Enter your Order ID to get real-time updates on your delivery.
        </p>
      </div>

      <div className="container mx-auto px-4 py-14 max-w-2xl">
        {/* Search Form */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 mb-8">
          <form onSubmit={handleTrack} className="flex flex-col sm:flex-row gap-3">
            <input
              type="text"
              value={orderId}
              onChange={(e) => setOrderId(e.target.value)}
              placeholder="Enter Order ID (e.g. SH-2026-00123)"
              className="flex-1 px-4 py-3 rounded-lg border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none transition-all text-sm"
            />
            <button type="submit"
              className="bg-primary-600 hover:bg-primary-700 text-white px-6 py-3 rounded-lg font-medium transition-all flex items-center space-x-2">
              <Search className="w-4 h-4" />
              <span>Track</span>
            </button>
          </form>
          <p className="text-gray-400 text-xs mt-3">
            💡 Tip: You can find your Order ID in your confirmation email or in My Orders.
          </p>
        </div>

        {/* Tracking Result */}
        {tracked && (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 animate-fade-in">
            <div className="flex items-start justify-between mb-6">
              <div>
                <p className="text-xs text-gray-400 uppercase tracking-wide font-medium">Order ID</p>
                <p className="font-bold text-gray-800 text-lg">{MOCK_ORDER.id}</p>
                <p className="text-gray-500 text-sm mt-1">{MOCK_ORDER.product}</p>
              </div>
              <div className="text-right">
                <span className="inline-block bg-green-100 text-green-700 text-xs font-semibold px-3 py-1.5 rounded-full">
                  {MOCK_ORDER.status}
                </span>
                <div className="flex items-center space-x-1 text-gray-400 text-xs mt-2 justify-end">
                  <Clock className="w-3 h-3" />
                  <span>Est. Delivery: {MOCK_ORDER.estimatedDelivery}</span>
                </div>
              </div>
            </div>

            {/* Timeline */}
            <div className="relative">
              {MOCK_ORDER.steps.map((step, i) => (
                <div key={i} className="flex items-start space-x-4 mb-6 last:mb-0">
                  <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center ${step.done ? 'bg-primary-600 text-white' : 'bg-gray-100 text-gray-400'}`}>
                    {step.icon}
                  </div>
                  {i < MOCK_ORDER.steps.length - 1 && (
                    <div className={`absolute left-5 mt-10 w-0.5 h-6 ${step.done ? 'bg-primary-400' : 'bg-gray-200'}`} style={{ top: `${i * 64 + 40}px` }} />
                  )}
                  <div className="pt-2">
                    <p className={`font-semibold text-sm ${step.done ? 'text-gray-800' : 'text-gray-400'}`}>{step.label}</p>
                    <p className="text-xs text-gray-400 mt-0.5">{step.date}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
