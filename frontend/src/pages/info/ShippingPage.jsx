import { Truck, Clock, MapPin, Package, Shield, AlertCircle } from 'lucide-react';

export const ShippingPage = () => {
  const zones = [
    { zone: 'Metro Cities', cities: 'Mumbai, Delhi, Bangalore, Chennai, Hyderabad, Kolkata', time: '1–2 Business Days', charge: 'FREE above ₹499' },
    { zone: 'Tier 2 Cities', cities: 'Pune, Ahmedabad, Jaipur, Lucknow, Surat, Nagpur', time: '2–4 Business Days', charge: 'FREE above ₹499' },
    { zone: 'Rest of India', cities: 'All other pin codes across India', time: '4–7 Business Days', charge: '₹49 flat (FREE above ₹999)' },
    { zone: 'Remote Areas', cities: 'North-East, Andaman & Nicobar, Lakshadweep', time: '7–12 Business Days', charge: '₹99 flat' },
  ];

  const steps = [
    { icon: '🛒', title: 'Order Placed', desc: 'You place your order and receive a confirmation email instantly.' },
    { icon: '✅', title: 'Order Confirmed', desc: 'We verify your order and payment within 1–2 hours.' },
    { icon: '📦', title: 'Packed & Dispatched', desc: 'Your order is carefully packed and handed to our courier partner.' },
    { icon: '🚚', title: 'Out for Delivery', desc: 'The courier is on the way to your address.' },
    { icon: '🎉', title: 'Delivered!', desc: 'Your package arrives at your doorstep. Enjoy!' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero */}
      <div className="bg-gradient-to-r from-primary-600 to-primary-800 text-white py-16 px-4 text-center">
        <Truck className="w-12 h-12 mx-auto mb-4 text-primary-200" />
        <h1 className="text-4xl font-bold mb-3">Shipping Information</h1>
        <p className="text-primary-100 text-lg max-w-xl mx-auto">
          Fast, reliable delivery across India. Here's everything you need to know about our shipping.
        </p>
      </div>

      <div className="container mx-auto px-4 py-14 max-w-5xl space-y-12">
        {/* Delivery Zones */}
        <section>
          <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center space-x-2">
            <MapPin className="w-6 h-6 text-primary-500" />
            <span>Delivery Zones & Timelines</span>
          </h2>
          <div className="overflow-x-auto rounded-2xl border border-gray-200 shadow-sm">
            <table className="w-full bg-white text-sm">
              <thead className="bg-primary-50 text-primary-700">
                <tr>
                  <th className="text-left px-6 py-4 font-semibold">Zone</th>
                  <th className="text-left px-6 py-4 font-semibold">Coverage</th>
                  <th className="text-left px-6 py-4 font-semibold">Delivery Time</th>
                  <th className="text-left px-6 py-4 font-semibold">Shipping Charge</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {zones.map((z) => (
                  <tr key={z.zone} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 font-medium text-gray-800">{z.zone}</td>
                    <td className="px-6 py-4 text-gray-500">{z.cities}</td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center space-x-1 text-green-600 font-medium">
                        <Clock className="w-4 h-4" />
                        <span>{z.time}</span>
                      </span>
                    </td>
                    <td className="px-6 py-4 text-gray-700">{z.charge}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Order Journey */}
        <section>
          <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center space-x-2">
            <Package className="w-6 h-6 text-primary-500" />
            <span>Your Order's Journey</span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-5 gap-4">
            {steps.map((step, i) => (
              <div key={i} className="bg-white rounded-xl border border-gray-100 shadow-sm p-5 text-center">
                <div className="text-3xl mb-3">{step.icon}</div>
                <h3 className="font-semibold text-gray-800 text-sm mb-1">{step.title}</h3>
                <p className="text-gray-400 text-xs leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Important Notes */}
        <section>
          <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center space-x-2">
            <AlertCircle className="w-6 h-6 text-primary-500" />
            <span>Important Notes</span>
          </h2>
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 space-y-3">
            {[
              'Orders placed before 2 PM IST on business days are dispatched the same day.',
              'Delivery timelines are estimates and may vary during peak seasons or public holidays.',
              'You will receive an SMS and email with your tracking details once your order is dispatched.',
              'We currently ship only within India. International shipping is coming soon!',
              'For bulk orders (10+ items), please contact us for special shipping arrangements.',
              'In case of a failed delivery attempt, our courier will try again the next business day.',
            ].map((note, i) => (
              <div key={i} className="flex items-start space-x-3">
                <Shield className="w-4 h-4 text-primary-500 flex-shrink-0 mt-0.5" />
                <p className="text-gray-600 text-sm">{note}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
