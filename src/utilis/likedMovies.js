const STORAGE_KEY = "likedMovies";

export function getLikedMovies() {
  return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
}

export function isLiked(movieId) {
  return getLikedMovies().some((m) => m.id === movieId);
}

export function toggleLike(movie) {
  const liked = getLikedMovies();
  
  const exists = liked.some((m) => m.id === movie.id);
  
  const updated = exists
    ? liked.filter((m) => m.id !== movie.id)
    : [{ ...movie, likedAt: Date.now() }, ...liked];
  
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));

  window.dispatchEvent(new Event("likedMoviesUpdated"));
  return !exists;
}