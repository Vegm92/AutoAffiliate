import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
import { Star, TrendingUp, Shield, Zap } from 'lucide-react'

const HomePage = () => {
  return (
    <>
      <Helmet>
        <title>AutoAffiliate - AI-Powered Product Reviews</title>
        <meta name="description" content="Get honest, AI-generated product reviews for the best affiliate products. Our automated system provides unbiased reviews to help you make informed purchasing decisions." />
        <meta name="keywords" content="AI reviews, product reviews, affiliate marketing, automated reviews, buying guide" />
      </Helmet>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-50 to-blue-100 py-20">
        <div className="container-custom text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            AI-Powered Product Reviews
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Get honest, automated reviews for the best affiliate products. 
            Our AI system analyzes thousands of products to bring you the most accurate recommendations.
          </p>
          <Link
            to="/reviews"
            className="bg-primary-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-primary-700 transition-colors inline-block"
          >
            Browse Reviews
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Why Choose Our Reviews?</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Our AI-powered system ensures unbiased, data-driven reviews that help you make the best purchasing decisions.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Zap className="w-6 h-6 text-primary-600" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">AI-Powered</h3>
              <p className="text-gray-600 text-sm">
                Advanced AI algorithms analyze products for comprehensive reviews
              </p>
            </div>

            <div className="text-center">
              <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-6 h-6 text-primary-600" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Unbiased</h3>
              <p className="text-gray-600 text-sm">
                No human bias - purely data-driven recommendations
              </p>
            </div>

            <div className="text-center">
              <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="w-6 h-6 text-primary-600" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Updated Daily</h3>
              <p className="text-gray-600 text-sm">
                Reviews are constantly updated with the latest product information
              </p>
            </div>

            <div className="text-center">
              <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="w-6 h-6 text-primary-600" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Quality Focused</h3>
              <p className="text-gray-600 text-sm">
                We only review products that meet our quality standards
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gray-900 text-white py-16">
        <div className="container-custom text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Find Your Next Product?</h2>
          <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
            Browse our extensive collection of AI-generated reviews and make informed purchasing decisions.
          </p>
          <Link
            to="/reviews"
            className="bg-white text-gray-900 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors inline-block"
          >
            Explore Reviews Now
          </Link>
        </div>
      </section>
    </>
  )
}

export default HomePage