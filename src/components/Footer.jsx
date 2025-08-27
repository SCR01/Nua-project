import React from 'react'
import { Link } from 'react-router-dom'

function Footer() {
  return (
    <footer className="bg-gray-800 dark:bg-gray-950 text-white mt-auto transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-6">
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-white border-b-2 border-primary-500 pb-2">
              Quick Links
            </h4>
            <ul className="space-y-2">
              <li><Link to="/" className="text-gray-300 hover:text-primary-400 transition-colors duration-200">🏠 Home</Link></li>
              <li><Link to="/favorites" className="text-gray-300 hover:text-primary-400 transition-colors duration-200">❤️ Favorites</Link></li>
              <li><Link to="/contact" className="text-gray-300 hover:text-primary-400 transition-colors duration-200">📞 Contact</Link></li>
            </ul>
          </div>
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-white border-b-2 border-primary-500 pb-2">
              Customer Service
            </h4>
            <ul className="space-y-2">
              <li><Link to="/cart" className="text-gray-300 hover:text-primary-400 transition-colors duration-200">🛒 Shopping Cart</Link></li>
              <li><Link to="/checkout" className="text-gray-300 hover:text-primary-400 transition-colors duration-200">✅ Checkout</Link></li>
              <li className="text-gray-300">📧 support@miniecommerce.com</li>
            </ul>
          </div>
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-white border-b-2 border-primary-500 pb-2">
              Follow Us
            </h4>
            <div className="space-y-2">
              <a href="#" aria-label="Facebook" className="text-gray-300 hover:text-primary-400 transition-colors duration-200 block">📘 Facebook</a>
              <a href="#" aria-label="Twitter" className="text-gray-300 hover:text-primary-400 transition-colors duration-200 block">🐦 Twitter</a>
              <a href="#" aria-label="Instagram" className="text-gray-300 hover:text-primary-400 transition-colors duration-200 block">📷 Instagram</a>
            </div>
          </div>
        </div>
        <div className="border-t border-gray-700 pt-6 text-center">
          <p className="text-gray-400 text-sm">© 2024 Mini E-commerce. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
