import { ShoppingBag, Package, Truck, Shield, TrendingUp, Sparkles } from 'lucide-react';

const features = [
  {
    icon: Truck,
    title: 'Free Shipping',
    description: 'On orders above ₹999',
    color: 'bg-blue-50 text-blue-600'
  },
  {
    icon: Shield,
    title: 'Secure Payment',
    description: '100% protected',
    color: 'bg-green-50 text-green-600'
  },
  {
    icon: Package,
    title: 'Easy Returns',
    description: '7 days return policy',
    color: 'bg-purple-50 text-purple-600'
  },
  {
    icon: TrendingUp,
    title: 'Best Deals',
    description: 'Save up to 50%',
    color: 'bg-orange-50 text-orange-600'
  },
];

export const FeatureSection = () => {
  return (
    <section className="bg-white border-y border-gray-100 py-12 content-visibility-auto">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="flex flex-col items-center text-center p-4 rounded-xl hover:bg-gray-50 transition-all duration-300 group animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className={`${feature.color} p-4 rounded-full mb-3 group-hover:scale-110 transition-transform duration-300`}>
                <feature.icon className="w-6 h-6" aria-hidden="true" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-1">{feature.title}</h3>
              <p className="text-sm text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
