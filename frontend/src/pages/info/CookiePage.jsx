import { Cookie, Settings, BarChart2, Shield, CheckCircle } from 'lucide-react';

export const CookiePage = () => {
  const cookieTypes = [
    {
      icon: <Shield className="w-6 h-6 text-green-500" />,
      name: 'Essential Cookies',
      required: true,
      desc: 'These cookies are necessary for the website to function properly. They enable core features like login sessions, shopping cart, and security. You cannot opt out of these.',
      examples: ['Session management', 'Authentication tokens', 'Security cookies', 'Cart persistence'],
    },
    {
      icon: <BarChart2 className="w-6 h-6 text-blue-500" />,
      name: 'Analytics Cookies',
      required: false,
      desc: 'These cookies help us understand how visitors interact with our website. All data is anonymized and used to improve our services.',
      examples: ['Page views tracking', 'User journey analysis', 'Performance monitoring', 'Error reporting'],
    },
    {
      icon: <Settings className="w-6 h-6 text-purple-500" />,
      name: 'Preference Cookies',
      required: false,
      desc: 'These cookies remember your settings and preferences to provide a more personalized experience on your next visit.',
      examples: ['Language preferences', 'Display settings', 'Recently viewed items', 'Search history'],
    },
    {
      icon: <Cookie className="w-6 h-6 text-orange-500" />,
      name: 'Marketing Cookies',
      required: false,
      desc: 'These cookies are used to show you relevant advertisements and promotions based on your browsing behavior.',
      examples: ['Ad personalization', 'Retargeting campaigns', 'Social media integration', 'Promotional offers'],
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero */}
      <div className="bg-gradient-to-r from-primary-600 to-primary-800 text-white py-16 px-4 text-center">
        <Cookie className="w-12 h-12 mx-auto mb-4 text-primary-200" />
        <h1 className="text-4xl font-bold mb-3">Cookie Policy</h1>
        <p className="text-primary-100">Last updated: February 18, 2026</p>
      </div>

      <div className="container mx-auto px-4 py-14 max-w-4xl space-y-10">
        {/* Intro */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
          <h2 className="text-xl font-bold text-gray-800 mb-3">What Are Cookies?</h2>
          <p className="text-gray-600 text-sm leading-relaxed">
            Cookies are small text files that are placed on your device when you visit a website. They help websites remember your preferences, keep you logged in, and understand how you use the site. ShopHub uses cookies to provide you with a better, faster, and more personalized shopping experience.
          </p>
        </div>

        {/* Cookie Types */}
        <div>
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Types of Cookies We Use</h2>
          <div className="space-y-4">
            {cookieTypes.map((type) => (
              <div key={type.name} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center space-x-3">
                    <div className="flex-shrink-0">{type.icon}</div>
                    <h3 className="font-bold text-gray-800">{type.name}</h3>
                  </div>
                  <span className={`text-xs font-semibold px-3 py-1 rounded-full ${type.required ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
                    {type.required ? 'Always Active' : 'Optional'}
                  </span>
                </div>
                <p className="text-gray-500 text-sm mb-4 leading-relaxed">{type.desc}</p>
                <div className="grid grid-cols-2 gap-2">
                  {type.examples.map((ex) => (
                    <div key={ex} className="flex items-center space-x-2 text-xs text-gray-400">
                      <CheckCircle className="w-3.5 h-3.5 text-gray-300 flex-shrink-0" />
                      <span>{ex}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Managing Cookies */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Managing Your Cookie Preferences</h2>
          <div className="text-gray-600 text-sm leading-relaxed space-y-3">
            <p>You can control and manage cookies in several ways:</p>
            <div className="space-y-3">
              {[
                { title: 'Browser Settings', desc: 'Most browsers allow you to block or delete cookies through their settings. Note that disabling essential cookies may affect website functionality.' },
                { title: 'Opt-Out Links', desc: 'For analytics cookies, you can opt out via Google Analytics Opt-out Browser Add-on. For marketing cookies, visit the Digital Advertising Alliance opt-out page.' },
                { title: 'Contact Us', desc: 'If you have questions about our cookie usage, email us at privacy@shophub.com and we\'ll help you manage your preferences.' },
              ].map((item) => (
                <div key={item.title} className="bg-gray-50 rounded-xl p-4">
                  <h3 className="font-semibold text-gray-700 mb-1">{item.title}</h3>
                  <p className="text-gray-500 text-sm">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Updates */}
        <div className="bg-primary-50 border border-primary-100 rounded-2xl p-6">
          <h2 className="font-bold text-gray-800 mb-2">Updates to This Policy</h2>
          <p className="text-gray-500 text-sm">We may update this Cookie Policy from time to time. We'll notify you of significant changes. Continued use of ShopHub after changes are posted means you accept the updated policy.</p>
        </div>
      </div>
    </div>
  );
};
