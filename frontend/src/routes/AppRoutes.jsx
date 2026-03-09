import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { lazy, Suspense } from 'react';
import { Layout } from '../components/layout/Layout';
import { ProtectedRoute } from './ProtectedRoute';
import { Loader } from '../components/common/Loader';

import { HomePage } from '../pages/HomePage';

// Lazy load other page components
const LoginPage = lazy(() => import('../pages/auth/LoginPage').then(m => ({ default: m.LoginPage })));
const RegisterPage = lazy(() => import('../pages/auth/RegisterPage').then(m => ({ default: m.RegisterPage })));
const ProductsPage = lazy(() => import('../pages/products/ProductsPage').then(m => ({ default: m.ProductsPage })));
const ProductDetailPage = lazy(() => import('../pages/products/ProductDetailPage').then(m => ({ default: m.ProductDetailPage })));
const CartPage = lazy(() => import('../pages/cart/CartPage').then(m => ({ default: m.CartPage })));
const CheckoutPage = lazy(() => import('../pages/checkout/CheckoutPage').then(m => ({ default: m.CheckoutPage })));
const OrdersPage = lazy(() => import('../pages/user/OrdersPage').then(m => ({ default: m.OrdersPage })));
const OrderDetailPage = lazy(() => import('../pages/user/OrderDetailPage').then(m => ({ default: m.OrderDetailPage })));
const WishlistPage = lazy(() => import('../pages/user/WishlistPage').then(m => ({ default: m.WishlistPage })));

// Info pages
const AboutPage = lazy(() => import('../pages/info/AboutPage').then(m => ({ default: m.AboutPage })));
const BlogPage = lazy(() => import('../pages/info/BlogPage').then(m => ({ default: m.BlogPage })));
const ContactPage = lazy(() => import('../pages/info/ContactPage').then(m => ({ default: m.ContactPage })));
const ShippingPage = lazy(() => import('../pages/info/ShippingPage').then(m => ({ default: m.ShippingPage })));
const ReturnsPage = lazy(() => import('../pages/info/ReturnsPage').then(m => ({ default: m.ReturnsPage })));
const TrackOrderPage = lazy(() => import('../pages/info/TrackOrderPage').then(m => ({ default: m.TrackOrderPage })));
const FAQPage = lazy(() => import('../pages/info/FAQPage').then(m => ({ default: m.FAQPage })));
const PrivacyPage = lazy(() => import('../pages/info/PrivacyPage').then(m => ({ default: m.PrivacyPage })));
const TermsPage = lazy(() => import('../pages/info/TermsPage').then(m => ({ default: m.TermsPage })));
const CookiePage = lazy(() => import('../pages/info/CookiePage').then(m => ({ default: m.CookiePage })));
const SettingsPage = lazy(() => import('../pages/user/SettingsPage').then(m => ({ default: m.SettingsPage })));
const ForgotPasswordPage = lazy(() => import('../pages/auth/ForgotPasswordPage').then(m => ({ default: m.ForgotPasswordPage })));
const NotFoundPage = lazy(() => import('../pages/info/NotFoundPage').then(m => ({ default: m.NotFoundPage })));

// Loading fallback component
const PageLoader = () => (
  <div className="min-h-screen flex items-center justify-center">
    <Loader />
  </div>
);

export const AppRoutes = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="login" element={
            <Suspense fallback={<PageLoader />}>
              <LoginPage />
            </Suspense>
          } />
          <Route path="register" element={
            <Suspense fallback={<PageLoader />}>
              <RegisterPage />
            </Suspense>
          } />
          <Route path="forgot-password" element={
            <Suspense fallback={<PageLoader />}>
              <ForgotPasswordPage />
            </Suspense>
          } />
          <Route path="products" element={
            <Suspense fallback={<PageLoader />}>
              <ProductsPage />
            </Suspense>
          } />
          <Route path="products/:id" element={
            <Suspense fallback={<PageLoader />}>
              <ProductDetailPage />
            </Suspense>
          } />
          <Route path="cart" element={
            <Suspense fallback={<PageLoader />}>
              <CartPage />
            </Suspense>
          } />
          <Route
            path="checkout"
            element={
              <ProtectedRoute>
                <Suspense fallback={<PageLoader />}>
                  <CheckoutPage />
                </Suspense>
              </ProtectedRoute>
            }
          />
          <Route
            path="orders"
            element={
              <ProtectedRoute>
                <Suspense fallback={<PageLoader />}>
                  <OrdersPage />
                </Suspense>
              </ProtectedRoute>
            }
          />
          <Route
            path="orders/:id"
            element={
              <ProtectedRoute>
                <Suspense fallback={<PageLoader />}>
                  <OrderDetailPage />
                </Suspense>
              </ProtectedRoute>
            }
          />
          {/* Wishlist */}
          <Route
            path="wishlist"
            element={
              <ProtectedRoute>
                <Suspense fallback={<PageLoader />}>
                  <WishlistPage />
                </Suspense>
              </ProtectedRoute>
            }
          />

          {/* Settings */}
          <Route
            path="settings"
            element={
              <ProtectedRoute>
                <Suspense fallback={<PageLoader />}>
                  <SettingsPage />
                </Suspense>
              </ProtectedRoute>
            }
          />
          {/* Info Pages */}
          <Route path="about" element={<Suspense fallback={<PageLoader />}><AboutPage /></Suspense>} />
          <Route path="blog" element={<Suspense fallback={<PageLoader />}><BlogPage /></Suspense>} />
          <Route path="contact" element={<Suspense fallback={<PageLoader />}><ContactPage /></Suspense>} />
          <Route path="shipping" element={<Suspense fallback={<PageLoader />}><ShippingPage /></Suspense>} />
          <Route path="returns" element={<Suspense fallback={<PageLoader />}><ReturnsPage /></Suspense>} />
          <Route path="track-order" element={<Suspense fallback={<PageLoader />}><TrackOrderPage /></Suspense>} />
          <Route path="faqs" element={<Suspense fallback={<PageLoader />}><FAQPage /></Suspense>} />
          <Route path="privacy-policy" element={<Suspense fallback={<PageLoader />}><PrivacyPage /></Suspense>} />
          <Route path="terms" element={<Suspense fallback={<PageLoader />}><TermsPage /></Suspense>} />
          <Route path="cookie-policy" element={<Suspense fallback={<PageLoader />}><CookiePage /></Suspense>} />
          
          {/* 404 Catch-all */}
          <Route path="*" element={<Suspense fallback={<PageLoader />}><NotFoundPage /></Suspense>} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};
