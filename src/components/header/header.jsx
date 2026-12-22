import React, { useState, useEffect } from "react";
import { HiOutlineSearch } from "react-icons/hi";
import { SlMenu } from "react-icons/sl";
import { VscChromeClose } from "react-icons/vsc";
import { useNavigate, useLocation } from "react-router-dom";
import { BsSunFill, BsMoonStars, BsMoonStarsFill } from "react-icons/bs";
import { useTheme } from "../../pages/context/ThemeContext";
import "./style.scss";
import { getLikedMovies, toggleLike } from "../../utilis/likedMovies";
import { AiFillHeart } from "react-icons/ai";

import ContentWrapper from "../contentWrapper/ContentWrapper";
import logo from "../../assets/movix-logo.svg";

const Header = () => {
  const [show, setShow] = useState("top");
  const [lastScrollY, setLastScrollY] = useState(0);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [query, setQuery] = useState("");
  const [showSearch, setShowSearch] = useState("");
  const [likedMovies, setLikedMovies] = useState([]);
  const [showLikedMenu, setShowLikedMenu] = useState(false);
  
  const navigate = useNavigate();
  const location = useLocation();
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const refresh = () => setLikedMovies(getLikedMovies());
    refresh();
    window.addEventListener("likedMoviesUpdated", refresh);
    return () => window.removeEventListener("likedMoviesUpdated", refresh);
  }, []);

  // scroll useEffect
  useEffect(() => {
    window.addEventListener("scroll", controlNavbar);
    return () => window.removeEventListener("scroll", controlNavbar);
  }, [lastScrollY]);

  // to bring already scrolled bar up
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location]);

  const controlNavbar = () => {
    if (window.scrollY > 200) {
      if (window.scrollY > lastScrollY && !mobileMenu) {
        setShow("hide");
      } else {
        setShow("show");
      }
    } else {
      setShow("top");
    }
    setLastScrollY(window.scrollY);
  };

  const searchQueryHandler = (e) => {
    if (e.key === "Enter" && query.length > 0) {
      navigate(`/search/${query}`);
      setTimeout(() => {
        setShowSearch(false);
      });
    }
  };

  const openSearch = () => {
    setMobileMenu(false);
    setShowSearch(true);
  };

  const openMobileMenu = () => {
    setMobileMenu(true);
    setShowSearch(false);
  };

  const navigationHandler = (type) => {
    if (type === "movie") {
      navigate("explore/movie");
    } else {
      navigate("explore/tv");
    }
    setMobileMenu(false);
  };

  const handleRemoveLiked = (e , movie) => {
    e.stopPropagation();
    toggleLike(movie);
  }
  return (
    <header className={`header ${mobileMenu ? "mobileView" : ""} ${show}`}>
      <ContentWrapper>
        <div
          className="logo"
          onClick={() => {
            navigate("/");
          }}
        >
          <img src={logo} alt="" />
        </div>

        <ul className="menuItems">
          <li
            className="menuItem"
            onClick={() => {
              navigationHandler("movie");
            }}
          >
            Movies
          </li>
          <li
            className="menuItem"
            onClick={() => {
              navigationHandler("tv");
            }}
          >
            TV Shoes
          </li>
          <li className="menuItem">
            <HiOutlineSearch onClick={openSearch} />
          </li>

          <li
            className="menuItem"
            onClick={() => {
              navigate("/classics");
              setMobileMenu(false);
            }}
          >
            Full Classic Movies
          </li>

          <li
            className="menuItem"
            onClick={() => {
              navigate("/free-movies");
              setMobileMenu(false);
            }}
          >
            Free Movies
          </li>
          <li
            className="menuItem themeToggle"
            onClick={toggleTheme}
            title={
              theme === "dark" ? "Switch to light Mode" : "Switch to Dark Page"
            }
          >
            {theme === "dark" ? <BsSunFill /> : <BsMoonStarsFill />}
          </li>

          <li
            className="menuItem"
            onClick={() => {
              navigate("/watchlist");
              setMobileMenu(false);
            }}
          >
            🔖 Watchlist
          </li>

          <li className="menuItem likedMenuItem">
            <div
              className="likedIcon"
              onClick={() => setShowLikedMenu((prev) => !prev)}
            >
              <AiFillHeart color="white" />
              {likedMovies.length > 0 && (
                <span className="likedBadge"> {likedMovies.length} </span>
              )}
            </div>
             
            {showLikedMenu && (
              <div className="likedDropdown">
                <h4>Liked Movies</h4>
                {likedMovies.length === 0 ? (
                  <p className="emptymsg">There is no liked movie</p>
                ) : (
                  likedMovies.map((movie) => (
                    <div
                      key={movie.id}
                      className="likedItem"
                      onClick={() => {
                        navigate(`/${movie.media_type}/${movie.id}`);
                        setShowLikedMenu(false);
                        setMobileMenu(false);
                      }}
                    >
                      {movie.poster ? (
                        <img src={movie.poster} alt={movie.title}></img>
                      ) : (
                        <div className="noImg">?</div>
                      )}
                      <span>{movie.title}</span>
                      <button
                        onClick={(e) => handleRemoveLiked(e, movie)}
                        className="removeBtn"
                      >
                        ✕
                      </button>
                    </div>
                  ))
                )}
              </div>
            )}
          </li>
        </ul>

        <div className="mobileMenuItems">
          <HiOutlineSearch onClick={openSearch} />
          {mobileMenu ? (
            <VscChromeClose
              onClick={() => {
                setMobileMenu(false);
              }}
            />
          ) : (
            <SlMenu onClick={openMobileMenu} />
          )}
        </div>
      </ContentWrapper>

      {showSearch && (
        <div className="searchBar">
          <ContentWrapper>
            <div className="searchInput">
              <input
                type="text"
                placeholder="Search for a movie or a tv show."
                onKeyUp={searchQueryHandler}
                onChange={(e) => setQuery(e.target.value)}
              />
              <VscChromeClose
                onClick={() => {
                  setShowSearch(false);
                }}
              />
            </div>
          </ContentWrapper>
        </div>
      )}
    </header>
  );
};

export default Header;
