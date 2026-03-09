import { Link } from 'react-router-dom';
import { useState } from 'react';
import axios from 'axios';
import { Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';
import toast from 'react-hot-toast';

export const Footer = () => {
  const [email, setEmail] = useState('');

  const [isLoading, setIsLoading] = useState(false);

  const handleNewsletterSubmit = async (e) => {
    e.preventDefault();
    if (!email) {
      toast.error('Please enter a valid email address');
      return;
    }

    try {
      setIsLoading(true);
      await axios.post(`${import.meta.env.VITE_API_URL || 'http://localhost:5000/api'}/subscribers`, { email });
      toast.success('Thank you for subscribing to our newsletter!');
      setEmail('');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to subscribe. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <footer className="bg-gray-900 text-white mt-auto">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="animate-fade-in">
            <h3 className="text-2xl font-bold mb-4 text-primary-400">ShopHub</h3>
            <p className="text-gray-400 mb-4">
              Your one-stop destination for quality products at unbeatable prices. Shop with confidence and convenience.
            </p>
            <div className="space-y-2 text-gray-400">
              <div className="flex items-center space-x-2">
                <MapPin className="w-4 h-4" />
                <span className="text-sm">123 Market Street, Mumbai, India</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="w-4 h-4" />
                <span className="text-sm">+91 (123) 456-7890</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="w-4 h-4" />
                <span className="text-sm">support@shophub.com</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="animate-fade-in" style={{animationDelay: '0.1s'}}>
            <h4 className="font-semibold text-lg mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/products" className="text-gray-400 hover:text-primary-400 transition-colors flex items-center">
                  <span className="mr-2">›</span> Shop All Products
                </Link>
              </li>
              <li>
                <Link to="/products?featured=true" className="text-gray-400 hover:text-primary-400 transition-colors flex items-center">
                  <span className="mr-2">›</span> Featured Items
                </Link>
              </li>
              <li>
                <Link to="/cart" className="text-gray-400 hover:text-primary-400 transition-colors flex items-center">
                  <span className="mr-2">›</span> Shopping Cart
                </Link>
              </li>
              <li>
                <Link to="/orders" className="text-gray-400 hover:text-primary-400 transition-colors flex items-center">
                  <span className="mr-2">›</span> My Orders
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-gray-400 hover:text-primary-400 transition-colors flex items-center">
                  <span className="mr-2">›</span> About Us
                </Link>
              </li>
              <li>
                <Link to="/blog" className="text-gray-400 hover:text-primary-400 transition-colors flex items-center">
                  <span className="mr-2">›</span> Blog
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Service */}
          <div className="animate-fade-in" style={{animationDelay: '0.2s'}}>
            <h4 className="font-semibold text-lg mb-4">Customer Service</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/contact" className="text-gray-400 hover:text-primary-400 transition-colors flex items-center">
                  <span className="mr-2">›</span> Contact Support
                </Link>
              </li>
              <li>
                <Link to="/shipping" className="text-gray-400 hover:text-primary-400 transition-colors flex items-center">
                  <span className="mr-2">›</span> Shipping Information
                </Link>
              </li>
              <li>
                <Link to="/returns" className="text-gray-400 hover:text-primary-400 transition-colors flex items-center">
                  <span className="mr-2">›</span> Returns &amp; Exchanges
                </Link>
              </li>
              <li>
                <Link to="/track-order" className="text-gray-400 hover:text-primary-400 transition-colors flex items-center">
                  <span className="mr-2">›</span> Track Your Order
                </Link>
              </li>
              <li>
                <Link to="/faqs" className="text-gray-400 hover:text-primary-400 transition-colors flex items-center">
                  <span className="mr-2">›</span> FAQs
                </Link>
              </li>
              <li>
                <Link to="/privacy-policy" className="text-gray-400 hover:text-primary-400 transition-colors flex items-center">
                  <span className="mr-2">›</span> Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms" className="text-gray-400 hover:text-primary-400 transition-colors flex items-center">
                  <span className="mr-2">›</span> Terms &amp; Conditions
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="animate-fade-in" style={{animationDelay: '0.3s'}}>
            <h4 className="font-semibold text-lg mb-4">Newsletter</h4>
            <p className="text-gray-400 mb-4">
              Subscribe to get special offers, free giveaways, and exclusive deals!
            </p>
            <form onSubmit={handleNewsletterSubmit} className="space-y-3">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="w-full px-4 py-2.5 rounded-lg bg-gray-800 text-white border border-gray-700 focus:border-primary-500 focus:ring-2 focus:ring-primary-500 focus:outline-none transition-all placeholder:text-gray-500"
                required
                aria-label="Email address for newsletter"
              />
              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-primary-600 hover:bg-primary-700 text-white font-medium py-2.5 px-4 rounded-lg transition-all duration-200 hover:shadow-lg disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {isLoading ? 'Subscribing...' : 'Subscribe Now'}
              </button>
            </form>
            
            {/* Social Media Links */}
            <div className="mt-6">
              <h5 className="font-semibold text-sm mb-3">Follow Us</h5>
              <div className="flex space-x-3">
                <a href="https://facebook.com" target="_blank" rel="noreferrer" aria-label="Follow us on Facebook" className="bg-gray-800 p-2 rounded-lg hover:bg-primary-600 transition-all duration-200">
                  <Facebook className="w-5 h-5" />
                </a>
                <a href="https://twitter.com" target="_blank" rel="noreferrer" aria-label="Follow us on Twitter" className="bg-gray-800 p-2 rounded-lg hover:bg-primary-600 transition-all duration-200">
                  <Twitter className="w-5 h-5" />
                </a>
                <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Follow us on Instagram" className="bg-gray-800 p-2 rounded-lg hover:bg-primary-600 transition-all duration-200">
                  <Instagram className="w-5 h-5" />
                </a>
                <a href="https://linkedin.com" target="_blank" rel="noreferrer" aria-label="Connect with us on LinkedIn" className="bg-gray-800 p-2 rounded-lg hover:bg-primary-600 transition-all duration-200">
                  <Linkedin className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-10 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-400 text-sm">
              © 2026 ShopHub. All rights reserved. Made with ❤️ in India
            </p>
            <div className="flex space-x-6 text-sm">
              <Link to="/privacy-policy" className="text-gray-400 hover:text-primary-400 transition-colors">
                Privacy Policy
              </Link>
              <Link to="/terms" className="text-gray-400 hover:text-primary-400 transition-colors">
                Terms of Service
              </Link>
              <Link to="/cookie-policy" className="text-gray-400 hover:text-primary-400 transition-colors">
                Cookie Policy
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

