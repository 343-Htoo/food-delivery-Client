import { configureStore } from '@reduxjs/toolkit'
import cardSlice from './CardSlice';
import  restaurantSlice  from './restaurantSlice'

export const store = configureStore({
  reducer: {
    cart : cardSlice,
    restaurant : restaurantSlice
  },
})