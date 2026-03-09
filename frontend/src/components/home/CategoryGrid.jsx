import { Link } from 'react-router-dom';
import { 
  Smartphone, 
  Shirt, 
  Book, 
  Dumbbell, 
  Sparkles, 
  Home, 
  Baby, 
  Music 
} from 'lucide-react';

const categories = [
  { name: 'Electronics', icon: Smartphone, color: 'from-blue-500 to-blue-600', count: '200+' },
  { name: 'Clothing', icon: Shirt, color: 'from-purple-500 to-purple-600', count: '150+' },
  { name: 'Books', icon: Book, color: 'from-amber-500 to-amber-600', count: '300+' },
  { name: 'Sports & Fitness', icon: Dumbbell, color: 'from-green-500 to-green-600', count: '120+' },
  { name: 'Beauty & Personal Care', icon: Sparkles, color: 'from-pink-500 to-pink-600', count: '180+' },
  { name: 'Home & Kitchen', icon: Home, color: 'from-red-500 to-red-600', count: '220+' },
  { name: 'Baby Products', icon: Baby, color: 'from-cyan-500 to-cyan-600', count: '90+' },
  { name: 'Musical Instruments', icon: Music, color: 'from-indigo-500 to-indigo-600', count: '75+' },
];

export const CategoryGrid = () => {
  return (
    <section className="bg-gradient-to-b from-white to-gray-50 py-16 content-visibility-auto">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-3">Shop by Category</h2>
          <p className="text-gray-600 text-lg">Browse our wide range of products</p>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {categories.map((category, index) => (
            <Link
              key={category.name}
              to={`/products?category=${encodeURIComponent(category.name)}`}
              className="group relative bg-white rounded-2xl p-6 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 overflow-hidden animate-scale-in"
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              {/* Gradient Background */}
              <div className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}></div>
              
              {/* Content */}
              <div className="relative z-10">
                <div className={`inline-flex p-4 rounded-xl bg-gradient-to-br ${category.color} mb-3 group-hover:scale-110 transition-transform duration-300`}>
                  <category.icon className="w-6 h-6 text-white" aria-hidden="true" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-1 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:bg-clip-text group-hover:from-primary-600 group-hover:to-primary-800 transition-all">
                  {category.name}
                </h3>
                <p className="text-sm text-gray-500">{category.count} items</p>
              </div>

              {/* Arrow indicator */}
              <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                <svg className="w-5 h-5 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};
