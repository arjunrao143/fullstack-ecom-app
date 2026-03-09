import { useState } from 'react';
import { Search } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const HeroSearch = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery)}`);
    }
  };

  return (
    <form onSubmit={handleSearch} className="max-w-2xl mx-auto mt-8 animate-scale-in" style={{ animationDelay: '0.3s' }}>
      <div className="relative">
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search for products..."
          className="w-full px-6 py-4 pr-14 rounded-full border-2 border-white/30 bg-white/10 backdrop-blur-md text-white placeholder-white/70 focus:outline-none focus:border-white/60 focus:bg-white/20 transition-all text-lg"
        />
        <button
          type="submit"
          className="absolute right-2 top-1/2 -translate-y-1/2 bg-white text-primary-600 p-3 rounded-full hover:scale-110 transition-transform duration-200 shadow-lg"
          aria-label="Search"
        >
          <Search className="w-5 h-5" />
        </button>
      </div>
      <div className="flex flex-wrap gap-2 mt-4 justify-center">
        <span className="text-white/80 text-sm">Popular:</span>
        {['Smartphones', 'Laptops', 'Headphones', 'Watches'].map((tag) => (
          <button
            key={tag}
            type="button"
            onClick={() => {
              setSearchQuery(tag);
              navigate(`/products?search=${tag}`);
            }}
            className="px-3 py-1 bg-white/20 hover:bg-white/30 text-white text-sm rounded-full transition-all hover:scale-105"
          >
            {tag}
          </button>
        ))}
      </div>
    </form>
  );
};
