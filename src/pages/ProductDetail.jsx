import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { fetchProductById, clearSelectedProduct } from '../store/productsSlice.js'
import { addToCart } from '../store/cartSlice.js'
import RatingStars from '../components/RatingStars.jsx'
import QuantitySelector from '../components/QuantitySelector.jsx'
import Loader from '../components/Loader.jsx'
import ErrorState from '../components/ErrorState.jsx'
import { formatPrice } from '../utils/currency.js'

function ProductDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const { selectedProduct, loading, error } = useSelector(state => state.products)

  const [quantity, setQuantity] = useState(1)

  useEffect(() => {
    dispatch(fetchProductById(id))
    return () => dispatch(clearSelectedProduct())
  }, [dispatch, id])

  const handleAddToCart = () => {
    if (selectedProduct) {
      dispatch(addToCart({
        id: selectedProduct.id,
        title: selectedProduct.title,
        price: selectedProduct.price,
        image: selectedProduct.image,
        quantity
      }))
      navigate('/cart')
    }
  }

  if (loading) return <Loader />
  if (error) return <ErrorState message={error} onRetry={() => dispatch(fetchProductById(id))} />
  if (!selectedProduct) return <Loader />

  return (
    <div className="flex items-center justify-center min-h-screen p-6 text-gray-900 transition-colors duration-300 bg-gray-100 dark:bg-gray-900 dark:text-gray-100">
      <div className="grid w-full max-w-5xl grid-cols-1 gap-6 p-6 transition-colors duration-300 bg-white shadow-lg dark:bg-gray-800 rounded-2xl md:grid-cols-2">
        
        {/* Image Section */}
        <div className="flex items-center justify-center">
          <img 
            src={selectedProduct.image} 
            alt={selectedProduct.title} 
            className="rounded-xl max-h-[500px] object-contain"
          />
        </div>

        {/* Info Section */}
        <div className="flex flex-col justify-between space-y-6">
          <div>
            <h1 className="mb-3 text-3xl font-bold">{selectedProduct.title}</h1>
            
            {/* Rating */}
            <div className="flex items-center gap-2 mb-4">
              <RatingStars rating={selectedProduct.rating?.rate || 0} />
              <span className="text-sm text-gray-500 dark:text-gray-400">({selectedProduct.rating?.count || 0} reviews)</span>
            </div>
            
            {/* Price */}
            <div className="mb-4 text-2xl font-semibold text-yellow-500">
              {formatPrice(selectedProduct.price)}
            </div>

            {/* Description */}
            <div>
              <h3 className="mb-1 text-lg font-semibold">Description</h3>
              <p className="leading-relaxed text-gray-700 dark:text-gray-300">{selectedProduct.description}</p>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-4">
            <div className="flex flex-col">
              <label className="mb-1 text-gray-600 dark:text-gray-400">Quantity:</label>
              <QuantitySelector 
                quantity={quantity} 
                onQuantityChange={setQuantity} 
                min={1} 
                max={5} 
              />
            </div>
            
            <button 
              onClick={handleAddToCart} 
              className="px-6 py-3 font-semibold text-black transition duration-200 bg-yellow-500 hover:bg-yellow-600 rounded-xl"
            >
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductDetail
