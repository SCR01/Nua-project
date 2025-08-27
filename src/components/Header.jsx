import React from 'react'
import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { useTheme } from '../contexts/ThemeContext.jsx'
import { formatPrice } from '../utils/currency.js'

function Header() {
  const cartItems = useSelector(state => state.cart.items)
  const cartTotal = useSelector(state => state.cart.total)
  const itemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0)
  const { isDarkMode, toggleTheme } = useTheme()

  return (
    <header className="sticky top-0 z-50 transition-colors duration-300 bg-white shadow-md dark:bg-gray-900">
      <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center">
            <h1 className="text-2xl font-bold text-gray-900 transition-colors duration-300 dark:text-white">
              Mini E-Commerce
            </h1>
          </Link>
          
          <nav className="flex items-center space-x-8">
            <Link to="/" className="font-medium text-gray-700 transition-colors duration-200 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400">
              Products
            </Link>
            <Link to="/favorites" className="font-medium text-gray-700 transition-colors duration-200 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400">
              ❤️ Favorites
            </Link>
            <Link to="/contact" className="font-medium text-gray-700 transition-colors duration-200 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400">
              Contact
            </Link>
            <Link to="/cart" className="flex items-center font-medium text-gray-700 transition-colors duration-200 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400">
              🛒 Cart
              {itemCount > 0 && (
                <span className="flex items-center justify-center w-5 h-5 ml-2 text-xs font-bold text-white bg-red-500 rounded-full">
                  {itemCount}
                </span>
              )}
            </Link>
            
            {/* Theme Toggle Button */}
            <button
              onClick={toggleTheme}
              className="p-2 text-gray-700 transition-colors duration-200 bg-gray-200 rounded-lg dark:bg-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600"
              aria-label="Toggle theme"
            >
              {isDarkMode ? '☀️' : '🌙'}
            </button>
          </nav>
        </div>
      </div>
    </header>
  )
}

export default Header

