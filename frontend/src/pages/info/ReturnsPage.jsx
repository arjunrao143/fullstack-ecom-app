import { RefreshCw, CheckCircle, XCircle, Clock, Package } from 'lucide-react';

export const ReturnsPage = () => {
  const eligible = [
    'Item received is damaged or defective',
    'Wrong item was delivered',
    'Item is significantly different from the description',
    'Item is missing parts or accessories',
    'Sealed product was already opened on delivery',
  ];

  const notEligible = [
    'Items returned after 7 days of delivery',
    'Used, washed, or altered items',
    'Items without original packaging or tags',
    'Perishable goods (food, flowers, etc.)',
    'Digital products and gift cards',
    'Customized or personalized items',
  ];

  const steps = [
    { step: '01', title: 'Initiate Return', desc: 'Go to My Orders, select the item, and click "Return/Exchange". Fill in the reason.' },
    { step: '02', title: 'Approval', desc: 'Our team reviews your request within 24 hours and sends you a confirmation.' },
    { step: '03', title: 'Pickup Scheduled', desc: 'A courier is scheduled to pick up the item from your address within 2 business days.' },
    { step: '04', title: 'Quality Check', desc: 'Once received, we inspect the item to ensure it meets our return conditions.' },
    { step: '05', title: 'Refund / Exchange', desc: 'Refund is processed within 5–7 business days, or your exchange is dispatched.' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero */}
      <div className="bg-gradient-to-r from-primary-600 to-primary-800 text-white py-16 px-4 text-center">
        <RefreshCw className="w-12 h-12 mx-auto mb-4 text-primary-200" />
        <h1 className="text-4xl font-bold mb-3">Returns & Exchanges</h1>
        <p className="text-primary-100 text-lg max-w-xl mx-auto">
          Not satisfied? No worries. We offer hassle-free returns within 7 days of delivery.
        </p>
      </div>

      <div className="container mx-auto px-4 py-14 max-w-5xl space-y-12">
        {/* Policy Highlight */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            { icon: <Clock className="w-6 h-6 text-primary-500" />, title: '7-Day Return Window', desc: 'Return any eligible item within 7 days of delivery.' },
            { icon: <Package className="w-6 h-6 text-primary-500" />, title: 'Free Pickup', desc: 'We arrange a free pickup from your doorstep.' },
            { icon: <RefreshCw className="w-6 h-6 text-primary-500" />, title: 'Easy Refunds', desc: 'Refunds processed within 5–7 business days.' },
          ].map((item) => (
            <div key={item.title} className="bg-white rounded-xl border border-gray-100 shadow-sm p-6 text-center">
              <div className="flex justify-center mb-3">{item.icon}</div>
              <h3 className="font-semibold text-gray-800 mb-1">{item.title}</h3>
              <p className="text-gray-500 text-sm">{item.desc}</p>
            </div>
          ))}
        </div>

        {/* Eligible / Not Eligible */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-2xl border border-green-100 shadow-sm p-6">
            <h2 className="text-lg font-bold text-gray-800 mb-4 flex items-center space-x-2">
              <CheckCircle className="w-5 h-5 text-green-500" />
              <span>Eligible for Return</span>
            </h2>
            <ul className="space-y-2">
              {eligible.map((item, i) => (
                <li key={i} className="flex items-start space-x-2 text-sm text-gray-600">
                  <CheckCircle className="w-4 h-4 text-green-400 flex-shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-white rounded-2xl border border-red-100 shadow-sm p-6">
            <h2 className="text-lg font-bold text-gray-800 mb-4 flex items-center space-x-2">
              <XCircle className="w-5 h-5 text-red-500" />
              <span>Not Eligible for Return</span>
            </h2>
            <ul className="space-y-2">
              {notEligible.map((item, i) => (
                <li key={i} className="flex items-start space-x-2 text-sm text-gray-600">
                  <XCircle className="w-4 h-4 text-red-400 flex-shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Return Process */}
        <section>
          <h2 className="text-2xl font-bold text-gray-800 mb-6">How to Return an Item</h2>
          <div className="space-y-4">
            {steps.map((s) => (
              <div key={s.step} className="bg-white rounded-xl border border-gray-100 shadow-sm p-5 flex items-start space-x-5">
                <div className="flex-shrink-0 w-10 h-10 bg-primary-600 text-white rounded-full flex items-center justify-center font-bold text-sm">
                  {s.step}
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800 mb-1">{s.title}</h3>
                  <p className="text-gray-500 text-sm">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
