import { useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { FreeMode, Navigation, Thumbs } from 'swiper/modules';
import { ZoomIn, ZoomOut, X, ChevronLeft, ChevronRight, Maximize2, RotateCw, Minimize2 } from 'lucide-react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/free-mode';
import 'swiper/css/navigation';
import 'swiper/css/thumbs';

export const ImageGallery = ({ images, productName }) => {
  const [thumbsSwiper, setThumbsSwiper] = useState(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isZoomModalOpen, setIsZoomModalOpen] = useState(false);
  const [zoomLevel, setZoomLevel] = useState(1);
  const [rotation, setRotation] = useState(0);

  const handleZoomIn = () => {
    setZoomLevel(prev => Math.min(prev + 0.25, 3));
  };

  const handleZoomOut = () => {
    setZoomLevel(prev => Math.max(prev - 0.25, 0.5));
  };

  const handleRotate = () => {
    setRotation(prev => (prev + 90) % 360);
  };

  const handleReset = () => {
    setZoomLevel(1);
    setRotation(0);
  };

  const openZoomModal = () => {
    setIsZoomModalOpen(true);
    setZoomLevel(1);
    setRotation(0);
  };

  const closeZoomModal = () => {
    setIsZoomModalOpen(false);
    handleReset();
  };

  return (
    <>
      <div className="space-y-4">
        {/* Main Image Slider */}
        <div className="relative group bg-white rounded-2xl shadow-lg overflow-hidden">
          <Swiper
            style={{
              '--swiper-navigation-color': '#fff',
              '--swiper-pagination-color': '#fff',
            }}
            spaceBetween={10}
            navigation={{
              prevEl: '.swiper-button-prev-custom',
              nextEl: '.swiper-button-next-custom',
            }}
            thumbs={{ swiper: thumbsSwiper && !thumbsSwiper.destroyed ? thumbsSwiper : null }}
            modules={[FreeMode, Navigation, Thumbs]}
            className="rounded-2xl overflow-hidden"
            onSlideChange={(swiper) => setActiveIndex(swiper.activeIndex)}
          >
            {images.map((image, index) => (
              <SwiperSlide key={index}>
                <div 
                  className="cursor-zoom-in relative flex items-center justify-center bg-white min-h-[500px]"
                  onClick={openZoomModal}
                >
                  <img
                    src={image}
                    alt={`${productName} - ${index + 1}`}
                    loading={index === 0 ? "eager" : "lazy"}
                    fetchpriority={index === 0 ? "high" : "auto"}
                    width="500"
                    height="500"
                    className="max-w-full max-h-[500px] object-contain p-8 hover:scale-105 transition-transform duration-300"
                  />
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Custom Navigation Buttons */}
          <button
            className="swiper-button-prev-custom absolute left-4 top-1/2 -translate-y-1/2 z-10 bg-white hover:bg-gray-50 p-3 rounded-full shadow-xl opacity-0 group-hover:opacity-100 transition-all hover:scale-110"
            aria-label="Previous image"
          >
            <ChevronLeft className="w-6 h-6 text-gray-800" />
          </button>
          <button
            className="swiper-button-next-custom absolute right-4 top-1/2 -translate-y-1/2 z-10 bg-white hover:bg-gray-50 p-3 rounded-full shadow-xl opacity-0 group-hover:opacity-100 transition-all hover:scale-110"
            aria-label="Next image"
          >
            <ChevronRight className="w-6 h-6 text-gray-800" />
          </button>

          {/* Zoom Button */}
          <button
            onClick={openZoomModal}
            className="absolute bottom-4 right-4 z-10 bg-black/80 hover:bg-black text-white px-4 py-2.5 rounded-lg flex items-center space-x-2 text-sm font-medium opacity-0 group-hover:opacity-100 transition-all hover:scale-105 shadow-lg"
          >
            <Maximize2 className="w-4 h-4" />
            <span>View Fullscreen</span>
          </button>

          {/* Image Counter */}
          <div className="absolute top-4 right-4 z-10 bg-black/80 text-white px-4 py-2 rounded-lg text-sm font-semibold shadow-lg">
            {activeIndex + 1} / {images.length}
          </div>
        </div>

        {/* Thumbnail Slider */}
        <Swiper
          onSwiper={setThumbsSwiper}
          spaceBetween={12}
          slidesPerView={4}
          freeMode={true}
          watchSlidesProgress={true}
          modules={[FreeMode, Navigation, Thumbs]}
          className="thumbnail-swiper px-1"
          breakpoints={{
            320: { slidesPerView: 3, spaceBetween: 8 },
            640: { slidesPerView: 4, spaceBetween: 10 },
            768: { slidesPerView: 5, spaceBetween: 12 },
            1024: { slidesPerView: 4, spaceBetween: 12 },
          }}
        >
          {images.map((image, index) => (
            <SwiperSlide key={index} className="h-auto">
              <div
                className={`cursor-pointer rounded-xl overflow-hidden border-3 transition-all duration-200 h-24 flex items-center justify-center bg-white ${
                  activeIndex === index
                    ? 'border-primary-600 shadow-xl scale-105 ring-2 ring-primary-200'
                    : 'border-gray-200 hover:border-primary-400 hover:shadow-md'
                }`}
              >
                <img
                  src={image}
                  alt={`${productName} thumbnail ${index + 1}`}
                  className="w-full h-full object-contain p-2"
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* Zoom Modal */}
      {isZoomModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center animate-fade-in">
          {/* Close Button */}
          <button
            onClick={closeZoomModal}
            className="absolute top-6 right-6 bg-white/10 hover:bg-white/20 text-white p-3 rounded-full transition-all hover:scale-110 z-20"
            aria-label="Close zoom"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Image Counter */}
          <div className="absolute top-6 left-6 bg-white/10 text-white px-4 py-2 rounded-lg text-sm font-semibold z-20">
            {activeIndex + 1} / {images.length}
          </div>

          {/* Zoom Controls */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 bg-white/10 backdrop-blur-md rounded-2xl p-4 flex items-center space-x-4 z-20">
            <button
              onClick={handleZoomOut}
              disabled={zoomLevel <= 0.5}
              className="p-3 bg-white/20 hover:bg-white/30 rounded-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              aria-label="Zoom out"
            >
              <ZoomOut className="w-5 h-5 text-white" />
            </button>

            <div className="flex items-center space-x-3 text-white">
              <span className="text-sm font-medium min-w-[60px] text-center">
                {Math.round(zoomLevel * 100)}%
              </span>
              <input
                type="range"
                min="50"
                max="300"
                step="25"
                value={zoomLevel * 100}
                onChange={(e) => setZoomLevel(parseInt(e.target.value) / 100)}
                className="w-32 accent-primary-500"
              />
            </div>

            <button
              onClick={handleZoomIn}
              disabled={zoomLevel >= 3}
              className="p-3 bg-white/20 hover:bg-white/30 rounded-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              aria-label="Zoom in"
            >
              <ZoomIn className="w-5 h-5 text-white" />
            </button>

            <div className="w-px h-8 bg-white/30"></div>

            <button
              onClick={handleRotate}
              className="p-3 bg-white/20 hover:bg-white/30 rounded-lg transition-all"
              aria-label="Rotate image"
            >
              <RotateCw className="w-5 h-5 text-white" />
            </button>

            <button
              onClick={handleReset}
              className="p-3 bg-white/20 hover:bg-white/30 rounded-lg transition-all"
              aria-label="Reset zoom"
            >
              <Minimize2 className="w-5 h-5 text-white" />
            </button>
          </div>

          {/* Navigation Arrows */}
          {images.length > 1 && (
            <>
              <button
                onClick={() => setActiveIndex(prev => (prev - 1 + images.length) % images.length)}
                className="absolute left-6 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/20 p-4 rounded-full transition-all hover:scale-110 z-20"
                aria-label="Previous image"
              >
                <ChevronLeft className="w-7 h-7 text-white" />
              </button>
              <button
                onClick={() => setActiveIndex(prev => (prev + 1) % images.length)}
                className="absolute right-6 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/20 p-4 rounded-full transition-all hover:scale-110 z-20"
                aria-label="Next image"
              >
                <ChevronRight className="w-7 h-7 text-white" />
              </button>
            </>
          )}

          {/* Zoomed Image */}
          <div className="relative max-w-7xl max-h-[80vh] overflow-hidden">
            <img
              src={images[activeIndex]}
              alt={`${productName} - ${activeIndex + 1}`}
              className="max-w-full max-h-full object-contain transition-all duration-300"
              style={{
                transform: `scale(${zoomLevel}) rotate(${rotation}deg)`,
              }}
            />
          </div>
        </div>
      )}
    </>
  );
};
