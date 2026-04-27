import { Link } from 'react-router-dom'

const Footer = () => {
  return (
    <footer className="bg-white border-t">
      <div className="container-custom py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">AutoAffiliate</h3>
            <p className="text-gray-600 text-sm">
              AI-powered affiliate review site providing honest and automated product reviews.
            </p>
          </div>
          
          <div>
            <h4 className="text-sm font-semibold text-gray-900 mb-4">Navigation</h4>
            <ul className="space-y-2">
              <li><Link to="/" className="text-gray-600 hover:text-primary-600 text-sm">Home</Link></li>
              <li><Link to="/reviews" className="text-gray-600 hover:text-primary-600 text-sm">Reviews</Link></li>
              <li><Link to="/about" className="text-gray-600 hover:text-primary-600 text-sm">About</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-sm font-semibold text-gray-900 mb-4">Legal</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-600 hover:text-primary-600 text-sm">Privacy Policy</a></li>
              <li><a href="#" className="text-gray-600 hover:text-primary-600 text-sm">Terms of Service</a></li>
              <li><a href="#" className="text-gray-600 hover:text-primary-600 text-sm">Affiliate Disclosure</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t mt-8 pt-8">
          <p className="text-center text-gray-500 text-sm">
            © {new Date().getFullYear()} AutoAffiliate. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer