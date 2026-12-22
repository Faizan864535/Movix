import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getLikedMovies, toggleLike } from "../../utilis/likedMovies";
import "./style.scss";

function LikedMoviesMenu() {
  const [likedMovies, setLikedMovies] = useState([]);
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

const refresh = () => setLikedMovies(getLikedMovies());

useEffect(() => {
  refresh();

  // listen for like/unlike items anywhere inside the app;
  window.addEventListener("likedMoviesUpdated", refresh);
  return () => window.removeEventListener("");
}, []);

const handleRemove = (e, movie) => {
  e.stopPropogation();
  toggleLike(movie);
};

return (
  <div className="liked-menu">
    <button onClick={() => setOpen((o) => !o)}>
       Liked{" "}
      {likedMovies.length > 0 && (
        <span className="badge">{likedMovies.length}</span>
      )}
    </button>

    {open && (
      <div className="dropdown">
        {likedMovies.length === 0 ? (
          <p>No liked movies yet</p>
        ) : (
          likedMovies.map((movie) => (
            <div
              key={movie.id}
              className="dropdown-item"
              onClick={() => {
                navigate(`/movie/${movie.id}`);
                setOpen(false);
              }}
            >
              <img src={movie.poster} alt={movie.title} />
              <span>{movie.title}</span>
              <button onClick={(e) => handleRemove(e, movie)}>✕</button>
            </div>
          ))
        )}
      </div>
    )}
  </div>
);
}
