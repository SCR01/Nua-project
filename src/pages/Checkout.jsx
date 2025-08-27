import { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { clearCart } from '../store/cartSlice.js'
import { formatPrice } from '../utils/currency.js'

function Checkout() {
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const { items, total } = useSelector(state => state.cart)
  
  const [formData, setFormData] = useState({ name: '', email: '', address: '' })
  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showPopup, setShowPopup] = useState(false)

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }))
    }
  }

  const validateForm = () => {
    const newErrors = {}
    if (!formData.name.trim()) newErrors.name = 'Name is required'
    if (!formData.email.trim()) newErrors.email = 'Email is required'
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Email is invalid'
    if (!formData.address.trim()) newErrors.address = 'Address is required'
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validateForm()) return
    setIsSubmitting(true)
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    dispatch(clearCart())
    setIsSubmitting(false)
    setShowPopup(true) // Show popup after order is placed
  }

  if (items.length === 0 && !showPopup) {
    navigate('/cart')
    return null
  }

  return (
    <div className="min-h-screen p-6 text-white bg-gray-900">
      <h1 className="mb-8 text-3xl font-bold text-center">Checkout</h1>
      <div className="grid max-w-6xl grid-cols-1 gap-8 mx-auto md:grid-cols-2">
        
        {/* Order Summary */}
        <div className="p-6 bg-gray-800 rounded-lg shadow-lg">
          <h2 className="mb-4 text-xl font-semibold">Order Summary</h2>
          <div className="space-y-4">
            {items.map(item => (
              <div key={item.id} className="flex items-center gap-4 pb-4 border-b border-gray-700">
                <img src={item.image} alt={item.title} className="object-cover w-24 h-24 rounded-lg" />
                <div>
                  <h4 className="font-medium">{item.title}</h4>
                  <p className="text-gray-400">Qty: {item.quantity}</p>
                  <p className="font-semibold text-blue-400">{formatPrice(item.price * item.quantity)}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="flex justify-between mt-6 text-lg font-bold">
            <span>Total:</span>
            <span>{formatPrice(total)}</span>
          </div>
        </div>
        
        {/* Shipping Form */}
        <div className="p-6 bg-gray-800 rounded-lg shadow-lg">
          <h2 className="mb-4 text-xl font-semibold">Shipping Information</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block mb-1">Full Name *</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                className={`w-full p-3 rounded-lg bg-gray-700 text-white border ${errors.name ? 'border-red-500' : 'border-gray-600'}`}
              />
              {errors.name && <p className="mt-1 text-sm text-red-500">{errors.name}</p>}
            </div>
            <div>
              <label className="block mb-1">Email *</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                className={`w-full p-3 rounded-lg bg-gray-700 text-white border ${errors.email ? 'border-red-500' : 'border-gray-600'}`}
              />
              {errors.email && <p className="mt-1 text-sm text-red-500">{errors.email}</p>}
            </div>
            <div>
              <label className="block mb-1">Address *</label>
              <textarea
                name="address"
                value={formData.address}
                onChange={handleInputChange}
                rows="3"
                className={`w-full p-3 rounded-lg bg-gray-700 text-white border ${errors.address ? 'border-red-500' : 'border-gray-600'}`}
              />
              {errors.address && <p className="mt-1 text-sm text-red-500">{errors.address}</p>}
            </div>
            <button 
              type="submit" 
              disabled={isSubmitting}
              className="w-full py-3 font-semibold text-white transition bg-blue-600 rounded-lg hover:bg-blue-700"
            >
              {isSubmitting ? 'Placing Order...' : 'Place Order'}
            </button>
          </form>
        </div>
      </div>

      {/* ✅ Popup Modal */}
      {showPopup && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-70">
          <div className="w-full max-w-sm p-8 text-center bg-gray-800 rounded-lg shadow-xl">
            <div className="mb-4 text-5xl">✅</div>
            <h2 className="mb-2 text-2xl font-bold">Order Placed Successfully!</h2>
            <p className="mb-6 text-gray-300">Thank you for your purchase. Your order has been confirmed.</p>
            <button 
              onClick={() => navigate('/')} 
              className="w-full px-6 py-3 font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700"
            >
              Continue Shopping
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default Checkout
