import { configureStore } from '@reduxjs/toolkit'
import mobilesReducer from '../features/mobiles/mobilesSlice'

export const store = configureStore({
  reducer: {
    mobiles: mobilesReducer,
  },
})
