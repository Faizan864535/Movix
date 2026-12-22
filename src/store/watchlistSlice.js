import { createSlice } from "@reduxjs/toolkit";
const STORAGE_KEY = "movix_watchlist";

const loadWatchListFromStorage = () => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch (err) {
    console.log("Could not read watchlist from storage")
    return [];
  }
};

const saveWatchListToStorage = (items) => {
localStorage.setItem(STORAGE_KEY , JSON.stringify(items));
};

export const watchlistSlice = createSlice({
    name:"watchlist",
    initialState:{
        items:loadWatchListFromStorage()
    },
   reducers: {
    toggleWatchlist: (state , action) => {
      const exists = state.items.some((item) => item.id === action.payload.id);
      if(exists){
        state.items = state.items.filter((item) => item.id !== action.payload.id)
      } else {
        state.items.push(action.payload)
      }
      saveWatchListToStorage(state.items);
    }
   } 
});

export const {toggleWatchlist} = watchlistSlice.actions;

export default watchlistSlice.reducer;