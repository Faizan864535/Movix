export const getStorage = (key) => {
  try {
    const stored = localStorage.getItem(key);
    return stored ? JSON.parse(stored) : [];
  } catch (error) {
    console.log("Storage Error", error);
    return [];
  }
};

export const getLikedMovies = () => {
  return getStorage("likedMovies");
};

export const getWatchListMovies = () => {
  return getStorage("movix_watchlist");
};

export const getRecentlyViewed = () => {
  return getStorage("recentlyViewed");
};

export const getDislikedMovies = () => {
  return getStorage("dislikedMovies");
};

export const addrecentlyViewed = (movie) => {
  const movies = getRecentlyViewed();
  
  const filtered = movies.filter((item) => item.id !== movie.id);
  const updated = [movie, ...filtered];
   
  localStorage.setItem("recentlyViewed", JSON.stringify(updated.slice(0, 20)));
};
