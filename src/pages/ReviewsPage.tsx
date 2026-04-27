import { Helmet } from 'react-helmet-async'
import { Star, ShoppingBag, Clock } from 'lucide-react'

const ReviewsPage = () => {
  // Mock data for demonstration - will be replaced with actual API data
  const reviews = [
    {
      id: 1,
      title: "Wireless Noise-Cancelling Headphones",
      rating: 4.5,
      reviewCount: 1247,
      price: "$199.99",
      category: "Electronics",
      image: "/api/placeholder/300/200",
      excerpt: "Excellent sound quality with superior noise cancellation. Perfect for travel and daily use."
    },
    {
      id: 2,
      title: "Ergonomic Office Chair",
      rating: 4.8,
      reviewCount: 892,
      price: "$299.99",
      category: "Furniture",
      image: "/api/placeholder/300/200",
      excerpt: "Super comfortable with great lumbar support. Ideal for long work hours."
    },
    {
      id: 3,
      title: "Smart Fitness Watch",
      rating: 4.3,
      reviewCount: 1563,
      price: "$249.99",
      category: "Fitness",
      image: "/api/placeholder/300/200",
      excerpt: "Comprehensive health tracking with accurate sensors and long battery life."
    }
  ]

  return (
    <>
      <Helmet>
        <title>Product Reviews - AutoAffiliate</title>
        <meta name="description" content="Browse our AI-generated product reviews. Find the best products across various categories with detailed analysis and ratings." />
        <meta name="keywords" content="product reviews, buying guide, product ratings, affiliate products" />
      </Helmet>

      <div className="container-custom py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Product Reviews</h1>
          <p className="text-gray-600 text-lg">
            AI-powered reviews to help you make informed decisions
          </p>
        </div>

        {/* Filters and Search (to be implemented) */}
        <div className="mb-8 p-6 bg-white rounded-lg shadow-sm border">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="flex-1">
              <input
                type="text"
                placeholder="Search products..."
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>
            <div className="flex gap-4">
              <select className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500">
                <option>All Categories</option>
                <option>Electronics</option>
                <option>Furniture</option>
                <option>Fitness</option>
              </select>
              <select className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500">
                <option>Sort by: Rating</option>
                <option>Price: Low to High</option>
                <option>Price: High to Low</option>
                <option>Most Reviews</option>
              </select>
            </div>
          </div>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reviews.map((review) => (
            <div key={review.id} className="bg-white rounded-lg shadow-sm border hover:shadow-md transition-shadow">
              <div className="h-48 bg-gray-200 rounded-t-lg flex items-center justify-center">
                <ShoppingBag className="w-12 h-12 text-gray-400" />
              </div>
              
              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm text-primary-600 font-semibold">{review.category}</span>
                  <span className="text-2xl font-bold text-gray-900">{review.price}</span>
                </div>
                
                <h3 className="text-lg font-semibold text-gray-900 mb-3">{review.title}</h3>
                
                <div className="flex items-center mb-3">
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${
                          i < Math.floor(review.rating)
                            ? 'text-yellow-400 fill-current'
                            : 'text-gray-300'
                        }`}
                      />
                    ))}
                    <span className="ml-2 text-sm text-gray-600">{review.rating}</span>
                  </div>
                  <span className="mx-2 text-gray-300">•</span>
                  <span className="text-sm text-gray-600">{review.reviewCount} reviews</span>
                </div>
                
                <p className="text-gray-600 text-sm mb-4">{review.excerpt}</p>
                
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-500 flex items-center">
                    <Clock className="w-3 h-3 mr-1" />
                    Updated today
                  </span>
                  <button className="bg-primary-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-primary-700 transition-colors">
                    Read Review
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination (to be implemented) */}
        <div className="flex justify-center mt-12">
          <nav className="flex items-center space-x-2">
            <button className="px-3 py-2 border border-gray-300 rounded-lg text-gray-600 hover:bg-gray-50">
              Previous
            </button>
            <button className="px-3 py-2 bg-primary-600 text-white rounded-lg font-semibold">1</button>
            <button className="px-3 py-2 border border-gray-300 rounded-lg text-gray-600 hover:bg-gray-50">2</button>
            <button className="px-3 py-2 border border-gray-300 rounded-lg text-gray-600 hover:bg-gray-50">3</button>
            <button className="px-3 py-2 border border-gray-300 rounded-lg text-gray-600 hover:bg-gray-50">
              Next
            </button>
          </nav>
        </div>
      </div>
    </>
  )
}

export default ReviewsPage