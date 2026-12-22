import genreMap from "./genreMap";

export function getMovieGenres(movie) {
  return movie.genre_ids?.map((id) => genreMap[id]).filter(Boolean || []);
}

export function calculateGenrePrefrences(
  likedMovies,
  watchlistMovies,
  recentlyViewed
) {
  const genreScores = {};
  
  const addGenres = (movies, weight) => {
    movies.forEach((movie) => {
      movie.genres?.forEach((genre) => {
        genreScores[genre] = (genreScores[genre] || 0) + weight;
      });
    });
  };
  
  addGenres(likedMovies, 5);
  addGenres(watchlistMovies, 3);
  addGenres(recentlyViewed, 1);  
  
  return genreScores;
}

export function calculateMovieScore(movie, genrePreferences) {
  let score = 0;
  const genres = getMovieGenres(movie);

  genres.forEach((genre) => {
    score += genrePreferences[genre] || 0;
  });

  score += (movie.vote_average || 0) * 0.5;
  return score;
}

export function getRecommendations(
  movies,
  likedMovies,
  watchlistMovies,
  recentlyViewed,
  dislikedMovies = []
) {
  const genrePreferences = calculateGenrePrefrences(
    likedMovies,
    watchlistMovies,
    recentlyViewed
  );
}

const likedIds = new Set(likedMovies.map((movie) => movie.id));

const watchlistIds = new Set(watchlistMovies.map((movie) => movie.id));

const dislikedIds = new Set(dislikedMovies.map((movie) => movie.id));

return movies

  .filter(
    (movie) =>
      !likedIds.has(movie.id) &&
      !watchlistIds.has(movie.id) &&
      !dislikedIds.has(movie.id)
  )

  .map((movie) => ({
    ...movie,
    recommendationScore: calculateMovieScore(movie, genrePreferences),
  }))

  .sort((a, b) => b.recommendationScore - a.recommendationScore);
