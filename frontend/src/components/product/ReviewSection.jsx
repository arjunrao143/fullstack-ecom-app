import { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { RatingStars } from './RatingStars';
import { ReviewForm } from './ReviewForm';
import { ThumbsUp, User, PenSquare } from 'lucide-react';
import { reviewService } from '../../services/reviewService';
import toast from 'react-hot-toast';

export const ReviewSection = ({ product }) => {
  const [sortBy, setSortBy] = useState('-createdAt');
  const [reviews, setReviews] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showReviewForm, setShowReviewForm] = useState(false);
  const { user } = useSelector((state) => state.auth);

  // Fetch reviews
  const fetchReviews = async () => {
    try {
      setIsLoading(true);
      const response = await reviewService.getProductReviews(product._id, {
        sort: sortBy,
        limit: 20,
      });
      setReviews(response.data || []);
    } catch (error) {
      console.error('Failed to fetch reviews:', error);
      // Use empty array instead of showing error if no reviews exist
      setReviews([]);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchReviews();
  }, [product._id, sortBy]);

  const handleReviewSubmitted = () => {
    fetchReviews();
  };

  const handleHelpful = async (reviewId) => {
    try {
      await reviewService.markHelpful(reviewId);
      // Update local state
      setReviews(reviews.map(r => 
        r._id === reviewId ? { ...r, helpful: r.helpful + 1 } : r
      ));
      toast.success('Thanks for your feedback!');
    } catch (error) {
      toast.error('Failed to mark as helpful');
    }
  };

  const handleWriteReview = () => {
    if (!user) {
      toast.error('Please login to write a review');
      return;
    }
    setShowReviewForm(true);
  };

  // Calculate rating breakdown
  const getRatingBreakdown = () => {
    const breakdown = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
    reviews.forEach(review => {
      breakdown[review.rating]++;
    });
    return breakdown;
  };

  const ratingBreakdown = getRatingBreakdown();
  const totalReviews = reviews.length;

  return (
    <>
      <div className="mt-12 bg-white rounded-2xl shadow-xl p-6 md:p-8 border border-gray-100">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold">Customer Reviews & Ratings</h2>
          <button
            onClick={handleWriteReview}
            className="flex items-center space-x-2 bg-primary-600 hover:bg-primary-700 text-white px-6 py-3 rounded-xl font-semibold transition-all hover:scale-105 shadow-lg"
          >
            <PenSquare className="w-5 h-5" />
            <span>Write Review</span>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          {/* Overall Rating */}
          <div className="flex flex-col items-center justify-center bg-gradient-to-br from-primary-50 to-primary-100 rounded-2xl p-6">
            <div className="text-5xl font-bold text-primary-600 mb-2">
              {product.rating > 0 ? product.rating.toFixed(1) : 'N/A'}
            </div>
            <RatingStars rating={product.rating} size="lg" showNumber={false} />
            <p className="text-gray-600 mt-2 font-medium">{product.numReviews} reviews</p>
          </div>

          {/* Rating Breakdown */}
          <div className="lg:col-span-2">
            <h3 className="font-semibold mb-4 text-lg">Rating Distribution</h3>
            {[5, 4, 3, 2, 1].map(star => {
              const count = ratingBreakdown[star];
              const percentage = totalReviews > 0 ? (count / totalReviews) * 100 : 0;
              
              return (
                <div key={star} className="flex items-center mb-3">
                  <span className="w-12 text-sm font-medium text-gray-700">{star} ★</span>
                  <div className="flex-1 mx-3">
                    <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                      <div
                        className="bg-gradient-to-r from-yellow-400 to-yellow-500 h-3 rounded-full transition-all duration-500"
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                  </div>
                  <span className="w-16 text-sm text-gray-600 text-right font-medium">
                    {count} ({percentage.toFixed(0)}%)
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Sort Options */}
        <div className="flex items-center justify-between mb-6 bg-gray-50 p-4 rounded-xl">
          <h3 className="font-semibold text-lg">
            Customer Reviews ({totalReviews})
          </h3>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-primary-500 focus:ring-2 focus:ring-primary-200 outline-none transition-all font-medium"
          >
            <option value="-helpful">Most Helpful</option>
            <option value="-createdAt">Most Recent</option>
            <option value="-rating">Highest Rating</option>
            <option value="rating">Lowest Rating</option>
          </select>
        </div>

        {/* Reviews List */}
        {isLoading ? (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-primary-600 border-t-transparent"></div>
            <p className="mt-4 text-gray-600">Loading reviews...</p>
          </div>
        ) : reviews.length === 0 ? (
          <div className="text-center py-12 bg-gray-50 rounded-xl">
            <div className="text-6xl mb-4">📝</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No reviews yet</h3>
            <p className="text-gray-600 mb-6">Be the first to share your experience!</p>
            <button
              onClick={handleWriteReview}
              className="inline-flex items-center space-x-2 bg-primary-600 hover:bg-primary-700 text-white px-6 py-3 rounded-xl font-semibold transition-all hover:scale-105"
            >
              <PenSquare className="w-5 h-5" />
              <span>Write First Review</span>
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            {reviews.map(review => (
              <div
                key={review._id}
                className="border-b border-gray-200 pb-6 last:border-b-0 hover:bg-gray-50 p-4 rounded-xl transition-colors"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-gradient-to-br from-primary-100 to-primary-200 rounded-full flex items-center justify-center">
                      <User className="w-6 h-6 text-primary-600" />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">{review.user?.name || 'Anonymous'}</p>
                      <p className="text-sm text-gray-500">
                        {new Date(review.createdAt).toLocaleDateString('en-IN', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric',
                        })}
                      </p>
                    </div>
                  </div>
                  <RatingStars rating={review.rating} size="sm" showNumber={false} />
                </div>

                <h4 className="font-semibold text-gray-900 mb-2 text-lg">{review.title}</h4>
                <p className="text-gray-700 mb-4 leading-relaxed">{review.comment}</p>

                <button 
                  onClick={() => handleHelpful(review._id)}
                  className="flex items-center space-x-2 text-gray-600 hover:text-primary-600 transition-colors bg-gray-100 hover:bg-primary-50 px-4 py-2 rounded-lg"
                >
                  <ThumbsUp className="w-4 h-4" />
                  <span className="text-sm font-medium">Helpful ({review.helpful || 0})</span>
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Review Form Modal */}
      {showReviewForm && (
        <ReviewForm
          productId={product._id}
          onReviewSubmitted={handleReviewSubmitted}
          onClose={() => setShowReviewForm(false)}
        />
      )}
    </>
  );
};
