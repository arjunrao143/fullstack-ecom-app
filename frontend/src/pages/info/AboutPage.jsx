import { ShoppingBag, Users, Award, Globe } from 'lucide-react';

export const AboutPage = () => {
  const stats = [
    { label: 'Happy Customers', value: '50,000+' },
    { label: 'Products Listed', value: '10,000+' },
    { label: 'Cities Served', value: '500+' },
    { label: 'Years of Trust', value: '5+' },
  ];

  const team = [
    { name: 'Rahul Sharma', role: 'CEO & Founder', emoji: '👨‍💼' },
    { name: 'Priya Patel', role: 'Head of Operations', emoji: '👩‍💼' },
    { name: 'Amit Verma', role: 'Chief Technology Officer', emoji: '👨‍💻' },
    { name: 'Sneha Gupta', role: 'Head of Customer Experience', emoji: '👩‍💻' },
  ];

  const values = [
    { icon: <ShoppingBag className="w-8 h-8 text-primary-500" />, title: 'Quality First', desc: 'We carefully curate every product to ensure the highest quality standards for our customers.' },
    { icon: <Users className="w-8 h-8 text-primary-500" />, title: 'Customer Centric', desc: 'Our customers are at the heart of everything we do. Your satisfaction is our top priority.' },
    { icon: <Award className="w-8 h-8 text-primary-500" />, title: 'Trust & Integrity', desc: 'We operate with complete transparency and honesty in all our business dealings.' },
    { icon: <Globe className="w-8 h-8 text-primary-500" />, title: 'Nationwide Reach', desc: 'Delivering smiles across 500+ cities in India with fast and reliable shipping.' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero */}
      <div className="bg-gradient-to-r from-primary-600 to-primary-800 text-white py-20 px-4 text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">About ShopHub</h1>
        <p className="text-xl text-primary-100 max-w-2xl mx-auto">
          India's most trusted online shopping destination, bringing quality products to your doorstep since 2020.
        </p>
      </div>

      {/* Stats */}
      <div className="bg-white py-12 px-4">
        <div className="container mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {stats.map((s) => (
            <div key={s.label} className="p-6 rounded-xl bg-primary-50 border border-primary-100">
              <div className="text-3xl font-bold text-primary-600 mb-1">{s.value}</div>
              <div className="text-gray-600 text-sm">{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Our Story */}
      <div className="container mx-auto px-4 py-16 max-w-4xl">
        <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">Our Story</h2>
        <div className="bg-white rounded-2xl shadow-sm p-8 text-gray-600 space-y-4 leading-relaxed">
          <p>
            ShopHub was founded in 2020 with a simple mission: to make quality products accessible to everyone across India at fair prices. What started as a small team of 5 passionate individuals in Mumbai has grown into a nationwide platform serving over 50,000 happy customers.
          </p>
          <p>
            We believe that shopping should be easy, enjoyable, and trustworthy. That's why we've built a platform that prioritizes product quality, transparent pricing, and exceptional customer service. Every product on ShopHub goes through a rigorous quality check before it reaches you.
          </p>
          <p>
            Today, ShopHub is more than just a marketplace — it's a community of shoppers who trust us to deliver the best. We're constantly growing, improving, and listening to our customers to make your shopping experience even better.
          </p>
        </div>
      </div>

      {/* Values */}
      <div className="bg-white py-16 px-4">
        <div className="container mx-auto max-w-5xl">
          <h2 className="text-3xl font-bold text-gray-800 mb-10 text-center">Our Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {values.map((v) => (
              <div key={v.title} className="flex items-start space-x-4 p-6 rounded-xl bg-gray-50 border border-gray-100">
                <div className="flex-shrink-0">{v.icon}</div>
                <div>
                  <h3 className="font-semibold text-gray-800 text-lg mb-1">{v.title}</h3>
                  <p className="text-gray-500 text-sm">{v.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Team */}
      <div className="container mx-auto px-4 py-16 max-w-5xl">
        <h2 className="text-3xl font-bold text-gray-800 mb-10 text-center">Meet Our Team</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {team.map((member) => (
            <div key={member.name} className="bg-white rounded-2xl shadow-sm p-6 text-center border border-gray-100 hover:shadow-md transition-shadow">
              <div className="text-5xl mb-3">{member.emoji}</div>
              <h3 className="font-semibold text-gray-800">{member.name}</h3>
              <p className="text-primary-500 text-sm mt-1">{member.role}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
