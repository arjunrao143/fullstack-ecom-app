import { FileText } from 'lucide-react';

const Section = ({ title, children }) => (
  <section className="mb-8">
    <h2 className="text-xl font-bold text-gray-800 mb-3">{title}</h2>
    <div className="text-gray-600 text-sm leading-relaxed space-y-2">{children}</div>
  </section>
);

export const TermsPage = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero */}
      <div className="bg-gradient-to-r from-primary-600 to-primary-800 text-white py-16 px-4 text-center">
        <FileText className="w-12 h-12 mx-auto mb-4 text-primary-200" />
        <h1 className="text-4xl font-bold mb-3">Terms & Conditions</h1>
        <p className="text-primary-100">Last updated: February 18, 2026</p>
      </div>

      <div className="container mx-auto px-4 py-14 max-w-3xl">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 md:p-10">
          <p className="text-gray-600 text-sm leading-relaxed mb-8">
            Welcome to ShopHub. By accessing or using our website and services, you agree to be bound by these Terms and Conditions. Please read them carefully before using our platform.
          </p>

          <Section title="1. Acceptance of Terms">
            <p>By creating an account, browsing, or making a purchase on ShopHub, you confirm that you are at least 18 years old (or have parental consent) and agree to these Terms and Conditions and our Privacy Policy. If you do not agree, please do not use our services.</p>
          </Section>

          <Section title="2. Account Registration">
            <p>To access certain features, you must create an account. You are responsible for:</p>
            <ul className="list-disc list-inside space-y-1 ml-2">
              <li>Providing accurate and up-to-date information during registration</li>
              <li>Maintaining the confidentiality of your account credentials</li>
              <li>All activities that occur under your account</li>
              <li>Notifying us immediately of any unauthorized use of your account</li>
            </ul>
            <p>ShopHub reserves the right to suspend or terminate accounts that violate these terms.</p>
          </Section>

          <Section title="3. Products & Pricing">
            <p>We strive to display accurate product information and pricing. However:</p>
            <ul className="list-disc list-inside space-y-1 ml-2">
              <li>Product images are for illustrative purposes and may slightly differ from the actual product</li>
              <li>Prices are subject to change without notice</li>
              <li>In case of a pricing error, we reserve the right to cancel the order and issue a full refund</li>
              <li>All prices are in Indian Rupees (INR) and inclusive of applicable taxes unless stated otherwise</li>
            </ul>
          </Section>

          <Section title="4. Orders & Payments">
            <p>When you place an order, you are making an offer to purchase. We reserve the right to accept or reject any order. An order is confirmed only when you receive a confirmation email from us.</p>
            <p>By providing payment information, you represent that you are authorized to use the payment method. All payments are processed securely through our payment partners.</p>
          </Section>

          <Section title="5. Shipping & Delivery">
            <p>Delivery timelines are estimates and not guaranteed. ShopHub is not responsible for delays caused by courier partners, natural disasters, or other circumstances beyond our control. Risk of loss and title for items pass to you upon delivery.</p>
          </Section>

          <Section title="6. Returns & Refunds">
            <p>Our return and refund policy is outlined in detail on our Returns & Exchanges page. By making a purchase, you agree to the terms of that policy. Refunds are processed to the original payment method within 5–7 business days of approval.</p>
          </Section>

          <Section title="7. Prohibited Activities">
            <p>You agree not to:</p>
            <ul className="list-disc list-inside space-y-1 ml-2">
              <li>Use our platform for any unlawful purpose</li>
              <li>Submit false or misleading information</li>
              <li>Attempt to gain unauthorized access to our systems</li>
              <li>Post fake reviews or manipulate ratings</li>
              <li>Resell products purchased from ShopHub without authorization</li>
              <li>Use automated bots or scrapers on our website</li>
            </ul>
          </Section>

          <Section title="8. Intellectual Property">
            <p>All content on ShopHub, including logos, text, images, and software, is the property of ShopHub or its licensors and is protected by Indian and international copyright laws. You may not reproduce, distribute, or create derivative works without our written permission.</p>
          </Section>

          <Section title="9. Limitation of Liability">
            <p>To the maximum extent permitted by law, ShopHub shall not be liable for any indirect, incidental, special, or consequential damages arising from your use of our services. Our total liability to you shall not exceed the amount you paid for the specific order giving rise to the claim.</p>
          </Section>

          <Section title="10. Governing Law">
            <p>These Terms are governed by the laws of India. Any disputes arising from these Terms shall be subject to the exclusive jurisdiction of the courts in Mumbai, Maharashtra, India.</p>
          </Section>

          <Section title="11. Changes to Terms">
            <p>We reserve the right to modify these Terms at any time. We will notify you of significant changes via email or a prominent notice on our website. Continued use of ShopHub after changes are posted constitutes your acceptance of the updated Terms.</p>
          </Section>

          <Section title="12. Contact Us">
            <p>For questions about these Terms, please contact us at <strong>legal@shophub.com</strong> or call us at <strong>+91 (123) 456-7890</strong>.</p>
          </Section>
        </div>
      </div>
    </div>
  );
};
