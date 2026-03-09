import { useState } from 'react';
import { Mail, Phone, MapPin, Clock, MessageSquare, CheckCircle } from 'lucide-react';
import toast from 'react-hot-toast';

export const ContactPage = () => {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast.error('Please fill in all required fields.');
      return;
    }
    setSubmitted(true);
    toast.success('Your message has been sent! We\'ll get back to you within 24 hours.');
  };

  const contactInfo = [
    { icon: <Mail className="w-5 h-5 text-primary-500" />, label: 'Email Us', value: 'support@shophub.com', sub: 'We reply within 24 hours' },
    { icon: <Phone className="w-5 h-5 text-primary-500" />, label: 'Call Us', value: '+91 (123) 456-7890', sub: 'Mon–Sat, 9 AM – 6 PM' },
    { icon: <MapPin className="w-5 h-5 text-primary-500" />, label: 'Visit Us', value: '123 Market Street, Mumbai', sub: 'Maharashtra, India – 400001' },
    { icon: <Clock className="w-5 h-5 text-primary-500" />, label: 'Working Hours', value: 'Mon – Sat: 9 AM – 6 PM', sub: 'Sunday: Closed' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero */}
      <div className="bg-gradient-to-r from-primary-600 to-primary-800 text-white py-16 px-4 text-center">
        <MessageSquare className="w-12 h-12 mx-auto mb-4 text-primary-200" />
        <h1 className="text-4xl font-bold mb-3">Contact Support</h1>
        <p className="text-primary-100 text-lg max-w-xl mx-auto">
          Have a question or need help? Our friendly support team is here for you.
        </p>
      </div>

      <div className="container mx-auto px-4 py-14 max-w-5xl">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Contact Info */}
          <div className="space-y-4">
            {contactInfo.map((item) => (
              <div key={item.label} className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm flex items-start space-x-4">
                <div className="flex-shrink-0 bg-primary-50 p-2 rounded-lg">{item.icon}</div>
                <div>
                  <p className="text-xs text-gray-400 font-medium uppercase tracking-wide">{item.label}</p>
                  <p className="text-gray-800 font-semibold text-sm mt-0.5">{item.value}</p>
                  <p className="text-gray-400 text-xs mt-0.5">{item.sub}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
            {submitted ? (
              <div className="flex flex-col items-center justify-center h-full py-12 text-center">
                <CheckCircle className="w-16 h-16 text-green-500 mb-4" />
                <h2 className="text-2xl font-bold text-gray-800 mb-2">Message Sent!</h2>
                <p className="text-gray-500">Thank you for reaching out. Our team will get back to you within 24 hours.</p>
                <button
                  onClick={() => { setSubmitted(false); setForm({ name: '', email: '', subject: '', message: '' }); }}
                  className="mt-6 bg-primary-600 text-white px-6 py-2.5 rounded-lg hover:bg-primary-700 transition-colors"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <>
                <h2 className="text-xl font-bold text-gray-800 mb-6">Send Us a Message</h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Name <span className="text-red-500">*</span></label>
                      <input name="name" value={form.name} onChange={handleChange} placeholder="Your full name"
                        className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none transition-all text-sm" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Email <span className="text-red-500">*</span></label>
                      <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="your@email.com"
                        className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none transition-all text-sm" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Subject</label>
                    <input name="subject" value={form.subject} onChange={handleChange} placeholder="What is this about?"
                      className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none transition-all text-sm" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Message <span className="text-red-500">*</span></label>
                    <textarea name="message" value={form.message} onChange={handleChange} rows={5} placeholder="Describe your issue or question in detail..."
                      className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none transition-all text-sm resize-none" />
                  </div>
                  <button type="submit"
                    className="w-full bg-primary-600 hover:bg-primary-700 text-white font-medium py-3 rounded-lg transition-all duration-200 hover:shadow-lg">
                    Send Message
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
