import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import InfiniteScroll from "react-infinite-scroll-component";
import "./style.scss";
import ContentWrapper from "../../components/contentWrapper/ContentWrapper";
import Spinner from "../../components/spinner/Spinner";

const API_KEY = import.meta.env.VITE_APP_YOUTUBE_KEY;

const FreeMovies = () => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [nextPageToken, setNextPageToken] = useState("");
  const [query, setQuery] = useState("full movie free");
  const navigate = useNavigate();
  
  
  const fetchMovies = (searchQuery, pageToken, append) => {
    setLoading(true);
    const params = new URLSearchParams({
      part: "snippet",
      q: searchQuery,
      videoDuration: "long",
      videoEmbeddable: "true",
      type: "video",
      videoCategoryId: "1",
      maxResults: "20",
      key: API_KEY,
      ...(pageToken && { pageToken }),
    });

    fetch(`https://www.googleapis.com/youtube/v3/search?${params}`)
      .then((res) => res.json())
      .then((data) => {
        const items = data.items || [];
        setNextPageToken(data.nextPageToken || "");
        setMovies((prev) => (append ? [...prev, ...items] : items));
      })
      .catch(() => setMovies([]))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    setMovies([]);
    setNextPageToken("");
    fetchMovies(query, "", false);
  }, [query]);

  const fetchNextPage = () => {
    fetchMovies(query, nextPageToken, true);
  };

  const onSearchKeyUp = (e) => {
    if (e.key === "Enter") {
      setQuery(e.target.value.trim() + " full movie free");
    }
  };

  return (
    <div className="freeMoviesPage">
      <ContentWrapper>
        <div className="pageHeader">
          <div className="pageTitle">Free Movies</div>
          <input
            type="text"
            className="moviesSearch"
            placeholder="Search free movies..."
            onKeyUp={onSearchKeyUp}
          />
        </div>
        <p className="pageSubtitle">
          Full length movies — free and legal on YouTube.
        </p>

        {loading && movies.length === 0 && <Spinner initial={true} />}

        {!loading && movies.length === 0 && (
          <span className="resultNotFound">No movies found.</span>
        )}

        {movies.length > 0 && (
          <InfiniteScroll
            className="content"
            dataLength={movies.length}
            next={fetchNextPage}
            hasMore={!!nextPageToken}
            loader={<Spinner />}
          >
            {movies.map((movie) => (
              <div
                key={movie.id.videoId}
                className="movieCard"
                onClick={() => navigate(`/free-movies/${movie.id.videoId}`)}
              >
                <div className="posterBlock">
                  <img
                    className="posterImg"
                    src={movie.snippet.thumbnails.high.url}
                    alt={movie.snippet.title}
                    loading="lazy"
                  />
                </div>
                <div className="textBlock">
                  <span className="title">{movie.snippet.title}</span>
                  <span className="date">
                    {movie.snippet.publishedAt?.slice(0, 4)}
                  </span>
                </div>
              </div>
            ))}
          </InfiniteScroll>
        )}
      </ContentWrapper>
    </div>
  );
};

export default FreeMovies;