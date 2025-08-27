import { createSlice } from '@reduxjs/toolkit'

const favoritesSlice = createSlice({
  name: 'favorites',
  initialState: {
    items: []
  },
  reducers: {
    addToFavorites: (state, action) => {
      const productId = action.payload
      if (!state.items.includes(productId)) {
        state.items.push(productId)
      }
    },
    removeFromFavorites: (state, action) => {
      const productId = action.payload
      state.items = state.items.filter(id => id !== productId)
    },
    toggleFavorite: (state, action) => {
      const productId = action.payload
      const index = state.items.indexOf(productId)
      if (index > -1) {
        state.items.splice(index, 1)
      } else {
        state.items.push(productId)
      }
    },
    clearFavorites: (state) => {
      state.items = []
    }
  }
})

export const { 
  addToFavorites, 
  removeFromFavorites, 
  toggleFavorite, 
  clearFavorites 
} = favoritesSlice.actions

export default favoritesSlice.reducer

