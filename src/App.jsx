import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import { fetchDataFromApi } from "./utilis/api";
import { useDispatch, useSelector } from "react-redux";
import { getApiConfiguration } from "./store/homeSlice";

import header from "./components/header/header";
import Footer from "./components/footer/footer";
import Home from "./pages/home/Home";
import Details from "./pages/details/Details";
import SearchResult from "./pages/searchResult/SearchResult";
import Explore from "./pages/explore/Explore";
import PageNotFound from "./pages/404/PageNotFound";
import Classics from "./pages/classics/Classics";
import ClassicPlayer from "./pages/classicPlayer/ClassicPlayer";
import FreeMovies from "./pages/FreeMovies/FreeMovie";
import FreeMoviePlayer from "./pages/FreeMoviePlayer/FreeMoviePlayer"
import Watchlist from "./pages/watchlist/Watchlist";


function App() {
  const dispatch = useDispatch();
  const { url } = useSelector((state) => state.home);
  
  useEffect(() => {
    fetchApiConfig();
  }, []);
  
  const fetchApiConfig = () => {
    fetchDataFromApi("/configuration").then((res) => {
      const url = {
        backdrop: res.images.secure_base_url + "w1280",
        poster :res.images.secure_base_url + "w342",
        profile :res.images.secure_base_url + "w185",
      }
      dispatch(getApiConfiguration(url));
    });
  };
  
  return (
    <BrowserRouter future={{v7_startTransition: true, v7_relativeSplatPath: true}}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/:mediaType/:id" element={<Details />} /> 
        <Route path="/search/:query" element={<SearchResult />} />
        <Route path="/explore/:mediaType" element={<Explore />}/>
        <Route path = "/classics" element = {<Classics />} />
        <Route path = "/classics/:identifier" element = {<ClassicPlayer />} />
        <Route path="/free-movies" element = {<FreeMovies/>} />
        <Route path="/free-movies/:videoId" element = {<FreeMoviePlayer/>}/>
        <Route path="/watchlist" element = {<Watchlist />} />
        <Route path="*" element= {<PageNotFound />} />   
      </Routes>
    </BrowserRouter>
  );
}

export default App;
 
