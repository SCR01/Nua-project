import React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { removeFromFavorites } from '../store/favoritesSlice.js'
import ProductCard from '../components/ProductCard.jsx'
import EmptyState from '../components/EmptyState.jsx'
import { formatPrice } from '../utils/currency.js'

function Favorites() {
  const dispatch = useDispatch()
  const favorites = useSelector(state => state.favorites.items)
  const products = useSelector(state => state.products.items)

  const handleRemoveFromFavorites = (productId) => {
    dispatch(removeFromFavorites(productId))
  }

  const favoriteProducts = products.filter(product => 
    favorites.includes(product.id)
  )

  if (favorites.length === 0) {
    return (
      <div className="py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold text-center text-gray-900 dark:text-white mb-8">My Favorites</h1>
          <EmptyState 
            message="You haven't added any favorites yet"
            suggestion="Browse our products and add items you love to your favorites!"
            buttonText="Browse Products"
            onAction={() => window.location.href = '/'}
          />
        </div>
      </div>
    )
  }

  return (
    <div className="py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-center text-gray-900 dark:text-white mb-4">My Favorites</h1>
        <p className="text-center text-gray-600 dark:text-gray-400 text-lg mb-8">
          {favorites.length} {favorites.length === 1 ? 'item' : 'items'} in your favorites
        </p>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-12">
          {favoriteProducts.map(product => (
            <div key={product.id} className="space-y-4">
              <ProductCard product={product} />
              <div className="text-center">
                <button 
                  className="btn-danger w-full"
                  onClick={() => handleRemoveFromFavorites(product.id)}
                  aria-label="Remove from favorites"
                >
                  ❌ Remove from Favorites
                </button>
              </div>
            </div>
          ))}
        </div>
        
        <div className="bg-white dark:bg-gray-800 p-8 rounded-lg shadow-lg text-center max-w-md mx-auto">
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">Favorites Summary</h3>
          <p className="text-gray-600 dark:text-gray-400 mb-2">Total items: {favorites.length}</p>
          <p className="text-gray-600 dark:text-gray-400">Total value: {formatPrice(
            favoriteProducts.reduce((sum, product) => sum + product.price, 0)
          )}</p>
        </div>
      </div>
    </div>
  )
}

export default Favorites

