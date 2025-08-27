import { Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { toggleFavorite } from '../store/favoritesSlice.js'
import { formatPrice } from '../utils/currency.js'
import RatingStars from './RatingStars.jsx'

function ProductCard({ product }) {
  const { id, title, price, image, rating } = product
  const dispatch = useDispatch()
  const favorites = useSelector(state => state.favorites.items)
  const isFavorite = favorites.includes(id)

  const handleToggleFavorite = (e) => {
    e.preventDefault()
    e.stopPropagation()
    dispatch(toggleFavorite(id))
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 overflow-hidden">
      <div className="relative h-64 bg-gray-100 dark:bg-gray-700 flex items-center justify-center p-4">
        <img 
          src={image} 
          alt={title} 
          className="w-full h-full object-contain transition-transform duration-300 hover:scale-105"
        />
        <button
          className={`absolute top-3 right-3 w-10 h-10 rounded-full bg-white/90 dark:bg-gray-800/90 hover:bg-white dark:hover:bg-gray-800 transition-all duration-200 flex items-center justify-center text-lg hover:scale-110 ${
            isFavorite ? 'text-red-500' : 'text-gray-400'
          }`}
          onClick={handleToggleFavorite}
          aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
        >
          {isFavorite ? '❤️' : '🤍'}
        </button>
      </div>
      <div className="p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2 line-clamp-2">
          <Link to={`/product/${id}`} className="hover:text-primary-600 dark:hover:text-primary-400 transition-colors duration-200">
            {title}
          </Link>
        </h3>
        <div className="flex items-center gap-2 mb-3">
          <RatingStars rating={rating?.rate || 0} />
          <span className="text-sm text-gray-600 dark:text-gray-400">({rating?.count || 0})</span>
        </div>
        <div className="text-xl font-bold text-gray-900 dark:text-white">{formatPrice(price)}</div>
      </div>
    </div>
  )
}

export default ProductCard

