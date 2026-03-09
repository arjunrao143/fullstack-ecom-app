import { Link } from 'react-router-dom';
import { useFeaturedProducts } from '../hooks/useProducts';
import { ProductCard } from '../components/products/ProductCard';
import { SkeletonCard } from '../components/common/SkeletonCard';
import { FeatureSection } from '../components/home/FeatureSection';
import { HeroSearch } from '../components/home/HeroSearch';
import { CategoryGrid } from '../components/home/CategoryGrid';
import { ArrowRight, TrendingUp, Star } from 'lucide-react';

export const HomePage = () => {
  const { data: featuredProducts, isLoading } = useFeaturedProducts();

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section with Search */}
      <section className="relative bg-gradient-to-br from-primary-600 via-primary-700 to-primary-900 text-white py-20 md:py-28 overflow-hidden">
        {/* Animated background elements */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        </div>

        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="inline-flex items-center bg-white/20 backdrop-blur-md px-4 py-2 rounded-full mb-6 animate-fade-in">
            <Star className="w-4 h-4 mr-2 fill-yellow-400 text-yellow-400" />
            <span className="text-sm font-medium">Trusted by 10,000+ happy customers</span>
          </div>
          
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-4 animate-slide-up">
            Welcome to <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-200 to-yellow-400">ShopHub</span>
          </h1>
          
          <p className="text-lg md:text-2xl mb-8 text-white/90 max-w-3xl mx-auto animate-slide-up" style={{ animationDelay: '0.1s' }}>
            Discover amazing products at unbeatable prices. Shop from thousands of items across multiple categories.
          </p>



          <div className="mt-12 flex flex-col sm:flex-row gap-4 justify-center items-center animate-scale-in" style={{ animationDelay: '0.4s' }}>
            <Link
              to="/products"
              className="inline-flex items-center bg-white text-primary-600 px-8 py-4 rounded-xl font-semibold hover:bg-gray-100 hover:scale-105 transition-all duration-200 shadow-2xl"
            >
              Browse All Products
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
            <Link
              to="/products?featured=true"
              className="inline-flex items-center bg-white/10 backdrop-blur-md border-2 border-white/30 text-white px-8 py-4 rounded-xl font-semibold hover:bg-white/20 hover:scale-105 transition-all duration-200"
            >
              View Deals
              <TrendingUp className="ml-2 w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Feature Section */}
      <FeatureSection />

      {/* Featured Products */}
      <section className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <div className="inline-flex items-center bg-primary-50 text-primary-600 px-4 py-2 rounded-full mb-4">
            <Star className="w-4 h-4 mr-2 fill-current" />
            <span className="text-sm font-semibold">FEATURED ITEMS</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-3">Handpicked for You</h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Explore our carefully curated selection of trending products
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {isLoading ? (
            <>
              {[...Array(8)].map((_, i) => (
                <SkeletonCard key={i} />
              ))}
            </>
          ) : (
            featuredProducts?.slice(0, 8).map((product, index) => (
              <div
                key={product._id}
                className="animate-scale-in"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <ProductCard product={product} priority={index < 4} />
              </div>
            ))
          )}
        </div>

        {!isLoading && featuredProducts?.length > 0 && (
          <div className="text-center mt-12">
            <Link
              to="/products"
              className="inline-flex items-center text-primary-600 hover:text-primary-700 font-semibold text-lg group"
            >
              View All Products
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        )}
      </section>

      {/* Category Grid */}
      <CategoryGrid />

      {/* Promotional Banner */}
      <section className="bg-gradient-to-r from-green-600 to-green-700 text-white py-16 my-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Special Offer!</h2>
          <p className="text-xl mb-6 text-green-100">Get up to 50% OFF on selected items this week</p>
          <Link
            to="/products"
            className="inline-flex items-center bg-white text-green-600 px-8 py-4 rounded-xl font-semibold hover:bg-gray-100 hover:scale-105 transition-all duration-200 shadow-xl"
          >
            Shop Now & Save
            <ArrowRight className="ml-2 w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  );
};
