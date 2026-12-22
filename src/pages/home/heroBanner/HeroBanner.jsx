import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./style.scss";
import { useSelector } from "react-redux";
import useFetch from "../../../hooks/useFetch";

import Img from "../../../components/lazyloadimg/Img";
import ContentWrapper from "../../../components/contentWrapper/contentWrapper";

const HeroBanner = () => {
  const [background, setBackground] = useState(""); // these are making local states.
  const [query, setQuery] = useState(""); // these are making local states.
  const navigate = useNavigate();
  const { data, loading } = useFetch("/movie/upcoming"); // these are takig data from outer states.
  const { url } = useSelector((state) => state.home);
  
  useEffect(() => {
    if (url.backdrop && data?.results?.length > 0) {
      const bg =
        url.backdrop +
        data?.results?.[Math.floor(Math.random() * 20)]?.backdrop_path;
      setBackground(bg);
    }
  }, [data, url]);

  const searchQueryHandler = (e) => {
    if (e.key === "Enter" && query.length > 0) {
      navigate(`/search/${query}`);
    }
  };
  
  return (
    <div className="heroBanner">
      {!loading && (
        <div className="backdrop-img">
          <Img src={background} eager />
        </div>
      )}
          
      <div className="opacity-layer"></div>
      
      <ContentWrapper>
        <div className="heroBannerContent">
          <span className="title">Welcome</span>
          <span className="subTitle">
            Millions of movies, TV shows and people to discover. Explore now.{" "}
          </span>
          <div className="searchInput">
            <input
              type="text"
              placeholder="Search for a movie or a tv show."
              onKeyUp={searchQueryHandler}
              onChange={(e) => setQuery(e.target.value)}
            />
            <button>Search</button>
          </div>
        </div>
      </ContentWrapper>
    </div>
  );
};

export default HeroBanner;
