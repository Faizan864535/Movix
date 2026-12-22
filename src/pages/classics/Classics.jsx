import React, { useState, useEffect, useRef } from "react";
import InfiniteScroll from "react-infinite-scroll-component";
import { useNavigate } from "react-router-dom";

import "./style.scss";

import ContentWrapper from "../../components/contentWrapper/ContentWrapper";
import Spinner from "../../components/spinner/spinner";

const ROWS_PER_PAGE = 24;

const buildUrl = (search, pageNum) => {
  const q = search
    ? `collection:feature_films AND mediatype:movies AND title:${search} AND -subject:adult AND -subject:sex AND -subject:erotic AND -subject:porn`
    : `collection:feature_films AND mediatype:movies AND -subject:adult AND -subject:sex AND -subject:erotic AND -subject:porn`;

  const params = new URLSearchParams();
  params.set("q", q);
  params.append("fl[]", "identifier");
  params.append("fl[]", "title");
  params.append("fl[]", "year");
  params.append("sort[]", "downloads desc");
  params.set("rows", ROWS_PER_PAGE);
  params.set("page", pageNum);
  params.set("output", "json");

  return `https://archive.org/advancedsearch.php?${params.toString()}`;
};
const Classics = () => {
  const [movies, setMovies] = useState([]);
  const [totalFound, setTotalFound] = useState(0);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [query, setQuery] = useState("");
  const navigate = useNavigate();
  const requestId = useRef(0);

  const fetchMovies = (pageNum, search, append) => {
    const thisRequest = ++requestId.current;
    setLoading(true);
    fetch(buildUrl(search, pageNum))
      .then((res) => {
        if (!res.ok) throw new Error("Failed");
        return res.json();
      })
      .then((data) => {
        if (thisRequest !== requestId.current) return;
        const docs = data?.response?.docs || [];
        setTotalFound(data?.response?.numFound || 0);
        setMovies((prev) => (append ? [...prev, ...docs] : docs));
      })
      .catch(() => {
        if (thisRequest !== requestId.current) return;
        setMovies((prev) => (append ? prev : []));
      })
      .finally(() => {
        if (thisRequest !== requestId.current) return;
        setLoading(false);
      });
  };

  useEffect(() => {
    setPage(1);
    fetchMovies(1, query, false);
  }, [query]);

  const fetchNextPage = () => {
    const nextPage = page + 1;
    setPage(nextPage);
    fetchMovies(nextPage, query, true);
  };

  const onSearchKeyUp = (e) => {
    if (e.key === "Enter") {
      setQuery(e.target.value.trim());
    }
  };

  return (
    <div className="classicsPage">
      <ContentWrapper>
        <div className="pageHeader">
          <div className="pageTitle">Classic Movies</div>
          <input
            type="text"
            className="classicsSearch"
            placeholder="Search classic movies..."
            onKeyUp={onSearchKeyUp}
          />
        </div>
        <p className="pageSubtitle">
          Full-length, public domain films — free and legal to watch.
        </p>

        {loading && movies.length === 0 && <Spinner initial={true} />}

        {!loading && movies.length === 0 ? (
          <span className="resultNotFound">No classic movies found.</span>
        ) : (
          <InfiniteScroll
            className="content"
            dataLength={movies.length}
            next={fetchNextPage}
            hasMore={movies.length < totalFound}
            loader={<Spinner />}
          >
            {movies.map((movie) => (
              <div
                key={movie.identifier}
                className="classicCard"
                onClick={() => navigate(`/classics/${movie.identifier}`)}
              >
                <div className="posterBlock">
                  <img
                    className="posterImg"
                    src={`https://archive.org/services/img/${movie.identifier}`}
                    alt={movie.title}
                    loading="lazy"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = PosterFallback;
                    }}
                  />
                </div>
                <div className="textBlock">
                  <span className="title">{movie.title}</span>
                  <span className="date">{movie.year || ""}</span>
                </div>
              </div>
            ))}
          </InfiniteScroll>
        )}
      </ContentWrapper>
    </div>
  );
};

export default Classics;
