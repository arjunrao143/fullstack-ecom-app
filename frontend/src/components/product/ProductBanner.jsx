import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

const banners = [
  {
    id: 1,
    text: '🎉 Free Shipping on Orders Above ₹999',
    color: 'bg-gradient-to-r from-blue-500 to-blue-600',
  },
  {
    id: 2,
    text: '🔥 Limited Time Offer - 20% OFF',
    color: 'bg-gradient-to-r from-red-500 to-red-600',
  },
  {
    id: 3,
    text: '⚡ Flash Sale - Hurry, Limited Stock!',
    color: 'bg-gradient-to-r from-purple-500 to-purple-600',
  },
  {
    id: 4,
    text: '✨ New Arrivals - Check Out Latest Collection',
    color: 'bg-gradient-to-r from-green-500 to-green-600',
  },
];

export const ProductBanner = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    if (!isPaused && isVisible) {
      const interval = setInterval(() => {
        setCurrentIndex((prev) => (prev + 1) % banners.length);
      }, 4000);

      return () => clearInterval(interval);
    }
  }, [isPaused, isVisible]);

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + banners.length) % banners.length);
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % banners.length);
  };

  if (!isVisible) return null;

  return (
    <div
      className="relative mb-6"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div
        className={`${banners[currentIndex].color} text-white px-6 py-4 rounded-lg shadow-lg flex items-center justify-between animate-fade-in`}
      >
        <button
          onClick={goToPrevious}
          className="p-1 hover:bg-white/20 rounded-full transition-colors"
          aria-label="Previous banner"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <p className="text-center font-semibold text-lg flex-1">
          {banners[currentIndex].text}
        </p>

        <button
          onClick={goToNext}
          className="p-1 hover:bg-white/20 rounded-full transition-colors"
          aria-label="Next banner"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        <button
          onClick={() => setIsVisible(false)}
          className="ml-4 p-1 hover:bg-white/20 rounded-full transition-colors"
          aria-label="Close banner"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Dots Indicator */}
      <div className="flex justify-center space-x-2 mt-3">
        {banners.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`h-2 rounded-full transition-all ${
              index === currentIndex ? 'w-6 bg-primary-600' : 'w-2 bg-gray-300'
            }`}
            aria-label={`Go to banner ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
};
