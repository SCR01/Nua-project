import { configureStore } from '@reduxjs/toolkit'
import productsReducer from './productsSlice.js'
import cartReducer from './cartSlice.js'
import favoritesReducer from './favoritesSlice.js'

export const store = configureStore({
  reducer: {
    products: productsReducer,
    cart: cartReducer,
    favorites: favoritesReducer,
  },
})

