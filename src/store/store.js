import { configureStore } from '@reduxjs/toolkit'
import { homeSlice } from './homeSlice'
import watchlistReducer from './watchlistSlice'

export const store = configureStore({
    reducer: {
        home: homeSlice.reducer,
        watchlist: watchlistReducer,
    },
});