import React from "react";
import {BsBookmarkPlus , BsBookmarkCheckFill } from "react-icons/bs";
import {useDispatch , useSelector } from "react-redux";
import {toggleWatchlist} from "../../store/watchlistSlice";
import "./style.scss";

const getGenreIds = (data) => {
    if(Array.isArray(data?.genre_ids)) return data.genre_ids;
    if(Array.isArray(data?.genres)) return data.genres.map(g => g.id);
    return [];
};

const WatchlistButton = ({data , mediaType , className = ""}) => {
    const dispatch = useDispatch();
    const {items} = useSelector((state) => state.watchlist);
    const inWatchlist = items.some((item) => item.id === data.id )
    
    if(!data?.id) return null;

const handleClick = (e) => {
    e.stopPropagation();
    e.preventDefault();
    dispatch(toggleWatchlist({
        id:data.id,
        title:data.title,
        name:data.name,
        poster_path: data.poster_path,
        genre_ids:getGenreIds(data),
        vote_average:data.vote_average,
        media_type:data.media_type || mediaType,
    }));
};

return(
    <button 
    type="button"
    onClick={handleClick}
    title={inWatchlist ? "Remove from Watchlist" : "Add to Watchlist"}
    className={`watchlistBtn ${inWatchlist ? "active" : ""}`}
    >
       {inWatchlist ? <BsBookmarkCheckFill /> : <BsBookmarkPlus />}
    </button>
)
}

export default WatchlistButton;