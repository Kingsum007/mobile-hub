import { createSlice } from '@reduxjs/toolkit'
import { mobilesCatalog } from '../../data/mobiles'

const initialState = {
  items: mobilesCatalog,
  filters: {
    search: '',
    brand: 'All',
    priceCap: 1500,
    minRefreshRate: 60,
    sortBy: 'featured',
  },
  favorites: [],
  compare: [],
}

const mobilesSlice = createSlice({
  name: 'mobiles',
  initialState,
  reducers: {
    setSearch(state, action) {
      state.filters.search = action.payload
    },
    setBrand(state, action) {
      state.filters.brand = action.payload
    },
    setPriceCap(state, action) {
      state.filters.priceCap = Number(action.payload)
    },
    setMinRefreshRate(state, action) {
      state.filters.minRefreshRate = Number(action.payload)
    },
    setSortBy(state, action) {
      state.filters.sortBy = action.payload
    },
    resetFilters(state) {
      state.filters = initialState.filters
    },
    toggleFavorite(state, action) {
      const id = action.payload
      if (state.favorites.includes(id)) {
        state.favorites = state.favorites.filter((favId) => favId !== id)
      } else {
        state.favorites.push(id)
      }
    },
    toggleCompare(state, action) {
      const id = action.payload
      if (state.compare.includes(id)) {
        state.compare = state.compare.filter((entry) => entry !== id)
        return
      }

      if (state.compare.length < 2) {
        state.compare.push(id)
      } else {
        state.compare = [state.compare[1], id]
      }
    },
    clearCompare(state) {
      state.compare = []
    },
  },
})

export const {
  setSearch,
  setBrand,
  setPriceCap,
  setMinRefreshRate,
  setSortBy,
  resetFilters,
  toggleFavorite,
  toggleCompare,
  clearCompare,
} = mobilesSlice.actions

export default mobilesSlice.reducer
