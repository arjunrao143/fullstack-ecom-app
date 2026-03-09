import { useState } from 'react';
import { ChevronDown, ChevronUp, HelpCircle } from 'lucide-react';

const faqs = [
  {
    category: 'Orders & Payments',
    items: [
      { q: 'How do I place an order?', a: 'Browse our products, add items to your cart, and proceed to checkout. You can pay using credit/debit cards, UPI, net banking, or cash on delivery.' },
      { q: 'Can I modify or cancel my order?', a: 'Yes! You can cancel or modify your order within 1 hour of placing it. Go to My Orders, select the order, and click "Cancel/Modify". After 1 hour, the order enters processing and cannot be changed.' },
      { q: 'What payment methods do you accept?', a: 'We accept all major credit/debit cards (Visa, Mastercard, RuPay), UPI (GPay, PhonePe, Paytm), net banking, and Cash on Delivery for orders up to ₹10,000.' },
      { q: 'Is it safe to use my card on ShopHub?', a: 'Absolutely. We use 256-bit SSL encryption and are PCI-DSS compliant. Your card details are never stored on our servers.' },
    ],
  },
  {
    category: 'Shipping & Delivery',
    items: [
      { q: 'How long does delivery take?', a: 'Metro cities: 1–2 days. Tier 2 cities: 2–4 days. Rest of India: 4–7 days. Remote areas: 7–12 days. You\'ll receive tracking details once dispatched.' },
      { q: 'Is there a minimum order for free shipping?', a: 'Yes! Orders above ₹499 get free shipping in metro and Tier 2 cities. For other areas, free shipping applies on orders above ₹999.' },
      { q: 'Can I change my delivery address?', a: 'You can change the delivery address within 1 hour of placing the order. After that, please contact our support team and we\'ll try our best to help.' },
      { q: 'What if I miss my delivery?', a: 'Our courier will attempt delivery twice. If both attempts fail, the package is held at the local hub for 3 days before being returned. You\'ll be notified at each step.' },
    ],
  },
  {
    category: 'Returns & Refunds',
    items: [
      { q: 'What is your return policy?', a: 'We offer a 7-day return window from the date of delivery for eligible items. Items must be unused, in original packaging with all tags intact.' },
      { q: 'How long does a refund take?', a: 'Once we receive and inspect the returned item, refunds are processed within 5–7 business days. The amount is credited back to your original payment method.' },
      { q: 'What if I receive a damaged product?', a: 'We\'re sorry to hear that! Please contact us within 48 hours of delivery with photos of the damage. We\'ll arrange a free replacement or full refund immediately.' },
    ],
  },
  {
    category: 'Account & Profile',
    items: [
      { q: 'How do I create an account?', a: 'Click "Register" on the top right, fill in your name, email, and password, and you\'re all set! You can also sign up using your Google account.' },
      { q: 'I forgot my password. What do I do?', a: 'Click "Forgot Password" on the login page, enter your registered email, and we\'ll send you a password reset link within a few minutes.' },
      { q: 'How do I update my profile information?', a: 'Log in and go to your Account Settings. You can update your name, email, phone number, and delivery addresses from there.' },
    ],
  },
];

const FAQItem = ({ q, a }) => {
  const [open, setOpen] = useState(false);
  return (
    <div className="border border-gray-100 rounded-xl overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-5 py-4 text-left bg-white hover:bg-gray-50 transition-colors"
      >
        <span className="font-medium text-gray-800 text-sm pr-4">{q}</span>
        {open ? <ChevronUp className="w-4 h-4 text-primary-500 flex-shrink-0" /> : <ChevronDown className="w-4 h-4 text-gray-400 flex-shrink-0" />}
      </button>
      {open && (
        <div className="px-5 pb-4 bg-white text-gray-500 text-sm leading-relaxed border-t border-gray-50">
          <p className="pt-3">{a}</p>
        </div>
      )}
    </div>
  );
};

export const FAQPage = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero */}
      <div className="bg-gradient-to-r from-primary-600 to-primary-800 text-white py-16 px-4 text-center">
        <HelpCircle className="w-12 h-12 mx-auto mb-4 text-primary-200" />
        <h1 className="text-4xl font-bold mb-3">Frequently Asked Questions</h1>
        <p className="text-primary-100 text-lg max-w-xl mx-auto">
          Find answers to the most common questions about shopping on ShopHub.
        </p>
      </div>

      <div className="container mx-auto px-4 py-14 max-w-3xl space-y-10">
        {faqs.map((section) => (
          <section key={section.category}>
            <h2 className="text-lg font-bold text-gray-800 mb-4 flex items-center space-x-2">
              <span className="w-2 h-5 bg-primary-500 rounded-full inline-block" />
              <span>{section.category}</span>
            </h2>
            <div className="space-y-2">
              {section.items.map((item) => (
                <FAQItem key={item.q} q={item.q} a={item.a} />
              ))}
            </div>
          </section>
        ))}

        {/* Still need help */}
        <div className="bg-primary-50 border border-primary-100 rounded-2xl p-6 text-center">
          <h3 className="font-bold text-gray-800 mb-2">Still have questions?</h3>
          <p className="text-gray-500 text-sm mb-4">Our support team is happy to help you with anything.</p>
          <a href="/contact" className="inline-block bg-primary-600 text-white px-6 py-2.5 rounded-lg text-sm font-medium hover:bg-primary-700 transition-colors">
            Contact Support
          </a>
        </div>
      </div>
    </div>
  );
};
