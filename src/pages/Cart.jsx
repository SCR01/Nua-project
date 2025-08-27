import { useSelector, useDispatch } from 'react-redux'
import { Link } from 'react-router-dom'
import { updateQuantity, removeFromCart } from '../store/cartSlice.js'
import QuantitySelector from '../components/QuantitySelector.jsx'
import EmptyState from '../components/EmptyState.jsx'
import { formatPrice, calculateSubtotal } from '../utils/currency.js'

function Cart() {
  const dispatch = useDispatch()
  const { items, total } = useSelector(state => state.cart)

  const handleQuantityChange = (id, newQuantity) => {
    dispatch(updateQuantity({ id, quantity: newQuantity }))
  }

  const handleRemoveItem = (id) => {
    dispatch(removeFromCart(id))
  }

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen p-6 text-gray-800 bg-gray-100 dark:bg-gray-900 dark:text-gray-100">
        <EmptyState 
          message="Your cart is empty. Start shopping to add items!" 
          icon="🛒" 
        />
        <Link 
          to="/" 
          className="px-6 py-3 mt-4 font-semibold text-black transition bg-yellow-500 rounded-lg hover:bg-yellow-600"
        >
          Continue Shopping
        </Link>
      </div>
    )
  }

  return (
    <div className="min-h-screen p-6 text-gray-900 bg-gray-100 dark:bg-gray-900 dark:text-gray-100">
      <div className="max-w-6xl p-6 mx-auto bg-white shadow-lg dark:bg-gray-800 rounded-xl">
        
        <h1 className="mb-6 text-3xl font-bold">Shopping Cart</h1>

        {/* Cart Items */}
        <div className="space-y-6">
          {items.map(item => (
            <div 
              key={item.id} 
              className="flex flex-col items-center justify-between pb-4 border-b border-gray-300 sm:flex-row sm:items-start dark:border-gray-700"
            >
              {/* Image */}
              <div className="flex-shrink-0 w-28 h-28">
                <img 
                  src={item.image} 
                  alt={item.title} 
                  className="object-contain w-full h-full rounded-lg"
                />
              </div>

              {/* Details */}
              <div className="flex-1 mt-4 text-center sm:ml-4 sm:mt-0 sm:text-left">
                <h3 className="text-lg font-semibold">{item.title}</h3>
                <p className="text-gray-500 dark:text-gray-400">{formatPrice(item.price)}</p>
              </div>

              {/* Quantity */}
              <div className="flex flex-col items-center mt-4 sm:mt-0">
                <QuantitySelector
                  quantity={item.quantity}
                  onQuantityChange={(newQuantity) => handleQuantityChange(item.id, newQuantity)}
                  min={1}
                  max={10}
                />
                <div className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                  {formatPrice(calculateSubtotal(item.price, item.quantity))}
                </div>
              </div>

              {/* Remove Button */}
              <button
                onClick={() => handleRemoveItem(item.id)}
                className="mt-4 text-2xl text-red-500 hover:text-red-600 sm:mt-0 sm:ml-4"
              >
                🗑️
              </button>
            </div>
          ))}
        </div>

        {/* Summary */}
        <div className="flex flex-col items-center justify-between pt-4 mt-8 border-t border-gray-300 sm:flex-row dark:border-gray-700">
          <h3 className="mb-4 text-xl font-semibold sm:mb-0">Total: {formatPrice(total)}</h3>
          <div className="flex gap-4">
            <Link 
              to="/" 
              className="px-6 py-3 font-semibold text-gray-800 transition bg-gray-200 rounded-lg dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 dark:text-gray-100"
            >
              Continue Shopping
            </Link>
            <Link 
              to="/checkout" 
              className="px-6 py-3 font-semibold text-black transition bg-yellow-500 rounded-lg hover:bg-yellow-600"
            >
              Proceed to Checkout
            </Link>
          </div>
        </div>

      </div>
    </div>
  )
}

export default Cart
