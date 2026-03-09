import { Shield } from 'lucide-react';

const Section = ({ title, children }) => (
  <section className="mb-8">
    <h2 className="text-xl font-bold text-gray-800 mb-3">{title}</h2>
    <div className="text-gray-600 text-sm leading-relaxed space-y-2">{children}</div>
  </section>
);

export const PrivacyPage = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero */}
      <div className="bg-gradient-to-r from-primary-600 to-primary-800 text-white py-16 px-4 text-center">
        <Shield className="w-12 h-12 mx-auto mb-4 text-primary-200" />
        <h1 className="text-4xl font-bold mb-3">Privacy Policy</h1>
        <p className="text-primary-100">Last updated: February 18, 2026</p>
      </div>

      <div className="container mx-auto px-4 py-14 max-w-3xl">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 md:p-10">
          <p className="text-gray-600 text-sm leading-relaxed mb-8">
            At ShopHub, we are committed to protecting your personal information and your right to privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website or make a purchase. Please read this policy carefully.
          </p>

          <Section title="1. Information We Collect">
            <p><strong>Personal Information:</strong> When you register or make a purchase, we collect your name, email address, phone number, and delivery address.</p>
            <p><strong>Payment Information:</strong> We collect payment details necessary to process your transactions. All payment data is encrypted and processed securely. We do not store your full card details.</p>
            <p><strong>Usage Data:</strong> We automatically collect information about how you interact with our website, including pages visited, time spent, and items viewed.</p>
            <p><strong>Device Information:</strong> We collect information about the device you use to access ShopHub, including IP address, browser type, and operating system.</p>
          </Section>

          <Section title="2. How We Use Your Information">
            <p>We use the information we collect to:</p>
            <ul className="list-disc list-inside space-y-1 ml-2">
              <li>Process and fulfill your orders</li>
              <li>Send order confirmations, shipping updates, and delivery notifications</li>
              <li>Respond to your customer service requests</li>
              <li>Send promotional emails and newsletters (only if you opt in)</li>
              <li>Improve our website, products, and services</li>
              <li>Detect and prevent fraud and unauthorized access</li>
              <li>Comply with legal obligations</li>
            </ul>
          </Section>

          <Section title="3. Sharing Your Information">
            <p>We do not sell, trade, or rent your personal information to third parties. We may share your information with:</p>
            <ul className="list-disc list-inside space-y-1 ml-2">
              <li><strong>Delivery Partners:</strong> To fulfill and deliver your orders</li>
              <li><strong>Payment Processors:</strong> To securely process your payments</li>
              <li><strong>Analytics Providers:</strong> To understand how our website is used (data is anonymized)</li>
              <li><strong>Legal Authorities:</strong> When required by law or to protect our rights</li>
            </ul>
          </Section>

          <Section title="4. Data Security">
            <p>We implement industry-standard security measures including 256-bit SSL encryption, secure servers, and regular security audits to protect your personal information. However, no method of transmission over the internet is 100% secure, and we cannot guarantee absolute security.</p>
          </Section>

          <Section title="5. Cookies">
            <p>We use cookies to enhance your browsing experience, remember your preferences, and analyze website traffic. You can control cookie settings through your browser. Disabling cookies may affect some features of our website. For more details, see our Cookie Policy.</p>
          </Section>

          <Section title="6. Your Rights">
            <p>You have the right to:</p>
            <ul className="list-disc list-inside space-y-1 ml-2">
              <li>Access the personal information we hold about you</li>
              <li>Request correction of inaccurate data</li>
              <li>Request deletion of your account and data</li>
              <li>Opt out of marketing communications at any time</li>
              <li>Lodge a complaint with the relevant data protection authority</li>
            </ul>
            <p className="mt-2">To exercise any of these rights, please contact us at <strong>privacy@shophub.com</strong>.</p>
          </Section>

          <Section title="7. Data Retention">
            <p>We retain your personal information for as long as your account is active or as needed to provide services. If you delete your account, we will delete your data within 30 days, except where we are required to retain it for legal or regulatory purposes.</p>
          </Section>

          <Section title="8. Children's Privacy">
            <p>ShopHub is not intended for children under the age of 13. We do not knowingly collect personal information from children. If you believe we have inadvertently collected such information, please contact us immediately.</p>
          </Section>

          <Section title="9. Changes to This Policy">
            <p>We may update this Privacy Policy from time to time. We will notify you of any significant changes by email or by posting a prominent notice on our website. Your continued use of ShopHub after changes are posted constitutes your acceptance of the updated policy.</p>
          </Section>

          <Section title="10. Contact Us">
            <p>If you have any questions about this Privacy Policy, please contact us:</p>
            <div className="bg-gray-50 rounded-lg p-4 mt-2 space-y-1">
              <p><strong>Email:</strong> privacy@shophub.com</p>
              <p><strong>Phone:</strong> +91 (123) 456-7890</p>
              <p><strong>Address:</strong> 123 Market Street, Mumbai, Maharashtra, India – 400001</p>
            </div>
          </Section>
        </div>
      </div>
    </div>
  );
};
