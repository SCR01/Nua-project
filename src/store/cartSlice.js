import { createSlice } from '@reduxjs/toolkit'
import { loadFromStorage, saveToStorage } from '../utils/storage.js'

const initialState = {
  items: loadFromStorage('cart') || [],
  total: 0,
}

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const { id, quantity = 1 } = action.payload
      const existingItem = state.items.find(item => item.id === id)
      
      if (existingItem) {
        existingItem.quantity += quantity
      } else {
        state.items.push({ ...action.payload, quantity })
      }
      
      state.total = state.items.reduce((sum, item) => sum + (item.price * item.quantity), 0)
      saveToStorage('cart', state.items)
    },
    updateQuantity: (state, action) => {
      const { id, quantity } = action.payload
      const item = state.items.find(item => item.id === id)
      
      if (item) {
        item.quantity = Math.max(1, Math.min(10, quantity))
        state.total = state.items.reduce((sum, item) => sum + (item.price * item.quantity), 0)
        saveToStorage('cart', state.items)
      }
    },
    removeFromCart: (state, action) => {
      state.items = state.items.filter(item => item.id !== action.payload)
      state.total = state.items.reduce((sum, item) => sum + (item.price * item.quantity), 0)
      saveToStorage('cart', state.items)
    },
    clearCart: (state) => {
      state.items = []
      state.total = 0
      saveToStorage('cart', [])
    },
  },
})

export const { addToCart, updateQuantity, removeFromCart, clearCart } = cartSlice.actions
export default cartSlice.reducer

