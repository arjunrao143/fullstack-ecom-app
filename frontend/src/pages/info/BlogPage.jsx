import { Clock, Tag } from 'lucide-react';

const posts = [
  {
    id: 1,
    title: '10 Tips for Smart Online Shopping',
    category: 'Shopping Tips',
    date: 'Feb 15, 2026',
    readTime: '5 min read',
    excerpt: 'Discover how to get the best deals, avoid scams, and make the most of your online shopping experience with these proven strategies.',
    emoji: '🛒',
    color: 'bg-blue-50 border-blue-100',
  },
  {
    id: 2,
    title: 'How to Choose the Right Product: A Buyer\'s Guide',
    category: 'Guides',
    date: 'Feb 10, 2026',
    readTime: '7 min read',
    excerpt: 'With thousands of products available, choosing the right one can be overwhelming. Here\'s a step-by-step guide to help you make the best decision.',
    emoji: '📋',
    color: 'bg-green-50 border-green-100',
  },
  {
    id: 3,
    title: 'Understanding Product Ratings & Reviews',
    category: 'Tips',
    date: 'Feb 5, 2026',
    readTime: '4 min read',
    excerpt: 'Learn how to read product reviews effectively, spot fake reviews, and use ratings to make informed purchase decisions.',
    emoji: '⭐',
    color: 'bg-yellow-50 border-yellow-100',
  },
  {
    id: 4,
    title: 'Top 5 Categories to Shop This Season',
    category: 'Trends',
    date: 'Jan 28, 2026',
    readTime: '3 min read',
    excerpt: 'Stay ahead of the trends! We\'ve curated the top 5 product categories that are flying off the shelves this season.',
    emoji: '🔥',
    color: 'bg-red-50 border-red-100',
  },
  {
    id: 5,
    title: 'Safe Online Payments: What You Need to Know',
    category: 'Security',
    date: 'Jan 20, 2026',
    readTime: '6 min read',
    excerpt: 'Your financial security matters. Learn about safe payment practices, how to identify secure websites, and protect your data online.',
    emoji: '🔒',
    color: 'bg-purple-50 border-purple-100',
  },
  {
    id: 6,
    title: 'How We Ensure Product Quality at ShopHub',
    category: 'Behind the Scenes',
    date: 'Jan 12, 2026',
    readTime: '5 min read',
    excerpt: 'Ever wondered how products get listed on ShopHub? Take a behind-the-scenes look at our quality control process.',
    emoji: '🏭',
    color: 'bg-orange-50 border-orange-100',
  },
];

export const BlogPage = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero */}
      <div className="bg-gradient-to-r from-primary-600 to-primary-800 text-white py-16 px-4 text-center">
        <h1 className="text-4xl font-bold mb-3">ShopHub Blog</h1>
        <p className="text-primary-100 text-lg max-w-xl mx-auto">
          Shopping tips, guides, trends, and more — everything you need to shop smarter.
        </p>
      </div>

      {/* Posts Grid */}
      <div className="container mx-auto px-4 py-14 max-w-5xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post) => (
            <article
              key={post.id}
              className={`bg-white rounded-2xl border shadow-sm hover:shadow-md transition-all duration-200 overflow-hidden cursor-pointer group`}
            >
              <div className={`${post.color} border-b p-6 text-5xl flex items-center justify-center h-32`}>
                {post.emoji}
              </div>
              <div className="p-5">
                <div className="flex items-center space-x-3 mb-3">
                  <span className="inline-flex items-center space-x-1 text-xs text-primary-600 bg-primary-50 px-2 py-1 rounded-full font-medium">
                    <Tag className="w-3 h-3" />
                    <span>{post.category}</span>
                  </span>
                  <span className="inline-flex items-center space-x-1 text-xs text-gray-400">
                    <Clock className="w-3 h-3" />
                    <span>{post.readTime}</span>
                  </span>
                </div>
                <h2 className="font-bold text-gray-800 text-base mb-2 group-hover:text-primary-600 transition-colors leading-snug">
                  {post.title}
                </h2>
                <p className="text-gray-500 text-sm leading-relaxed line-clamp-3">{post.excerpt}</p>
                <div className="mt-4 text-xs text-gray-400">{post.date}</div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
};
