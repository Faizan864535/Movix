import React from "react";
import { useSelector } from "react-redux";
import ContentWrapper from "../../components/contentWrapper/ContentWrapper";
import MovieCard from "../../components/movieCard/movieCard";
import "./style.scss";

const Watchlist = () => {
    const {items} = useSelector((state) => state.watchlist);
    return(
     <div className="watchlistPage">
            <ContentWrapper>
                <h2 className="pageTitle">My Watchlist</h2>

                {items.length === 0 ? (
                    <div className="emptyState">
                        <p>No items in your watchlist yet.</p>
                        <p>Click the 🔖 bookmark icon on any movie or show to save it here.</p>
                    </div>
                ) : (
                    <div className="movieGrid">
                        {items.map((item) => (
                            <MovieCard
                                key={item.id}
                                data={item}
                                mediaType={item.media_type}
                            />
                        ))}
                    </div>
                )}
            </ContentWrapper>
        </div>

    )
}

export default Watchlist;