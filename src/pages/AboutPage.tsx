import { Helmet } from 'react-helmet-async'
import { Brain, Shield, TrendingUp, Users } from 'lucide-react'

const AboutPage = () => {
  return (
    <>
      <Helmet>
        <title>About Us - AutoAffiliate</title>
        <meta name="description" content="Learn about AutoAffiliate - how we use AI to generate unbiased product reviews and help consumers make informed purchasing decisions." />
        <meta name="keywords" content="about AutoAffiliate, AI reviews, how it works, our mission" />
      </Helmet>

      <div className="container-custom py-12">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900 mb-6">About AutoAffiliate</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We're revolutionizing product reviews with artificial intelligence, providing 
            unbiased, data-driven recommendations to help you make the best purchasing decisions.
          </p>
        </div>

        {/* Mission Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Mission</h2>
            <p className="text-gray-600 mb-6">
              At AutoAffiliate, we believe that consumers deserve honest, unbiased product reviews 
              free from human bias and commercial influence. Our mission is to leverage the power 
              of artificial intelligence to analyze products objectively and provide transparent 
              recommendations.
            </p>
            <p className="text-gray-600">
              We combine advanced AI algorithms with comprehensive data analysis to deliver reviews 
              that are based on facts, not opinions. Every review is generated through a rigorous 
              process that evaluates multiple factors including product features, user feedback, 
              price comparison, and market trends.
            </p>
          </div>
          <div className="bg-gradient-to-br from-primary-50 to-blue-100 rounded-2xl p-8 flex items-center justify-center">
            <Brain className="w-24 h-24 text-primary-600" />
          </div>
        </div>

        {/* How It Works */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">How It Works</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <TrendingUp className="w-8 h-8 text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Data Collection</h3>
              <p className="text-gray-600">
                Our AI system gathers data from multiple sources including product specifications, 
                user reviews, pricing history, and market trends.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Brain className="w-8 h-8 text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">AI Analysis</h3>
              <p className="text-gray-600">
                Advanced algorithms process the data to identify patterns, compare features, 
                and evaluate product quality objectively.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Shield className="w-8 h-8 text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Review Generation</h3>
              <p className="text-gray-600">
                The system generates comprehensive reviews with ratings, pros/cons, 
                and recommendations based on the analysis.
              </p>
            </div>
          </div>
        </div>

        {/* Values */}
        <div className="bg-gray-50 rounded-2xl p-12">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">Our Values</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Transparency</h3>
              <p className="text-gray-600">
                We believe in complete transparency about how our reviews are generated. 
                Every review includes information about the data sources and analysis methods used.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Objectivity</h3>
              <p className="text-gray-600">
                Our AI systems are designed to eliminate human bias. Reviews are based 
                solely on data and factual analysis, not personal opinions.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Accuracy</h3>
              <p className="text-gray-600">
                We continuously update our algorithms and data sources to ensure our reviews 
                remain accurate and relevant in a rapidly changing market.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">User Focus</h3>
              <p className="text-gray-600">
                Everything we do is focused on helping users make better purchasing decisions. 
                We prioritize user needs over commercial interests.
              </p>
            </div>
          </div>
        </div>

        {/* Team Section (Placeholder) */}
        <div className="text-center mt-20">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Powered by Innovation</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Our team of AI experts and data scientists work tirelessly to improve our review system, 
            ensuring you get the most reliable and up-to-date product information available.
          </p>
          <div className="mt-8 flex justify-center">
            <Users className="w-12 h-12 text-primary-600" />
          </div>
        </div>
      </div>
    </>
  )
}

export default AboutPage