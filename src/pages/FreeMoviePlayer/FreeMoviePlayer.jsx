import React from "react";
import { useParams, useNavigate } from "react-router-dom";

import "./style.scss";
import ContentWrapper from "../../components/contentWrapper/ContentWrapper";

const FreeMoviePlayer = () => {
  const { videoId } = useParams();
  const navigate = useNavigate();

  return (
    <div className="freeMoviePlayerPage">
      <ContentWrapper>
        <span className="backBtn" onClick={() => navigate(-1)}>
          &larr; Back to Free Movies
        </span>

        <div className="playerFrame">
          <iframe
            src={`https://www.youtube.com/embed/${videoId}?autoplay`}
            title="Free Movie Player"
            frameBorder="0"
            allow="autoplay; fulscreen"
            allowFullScreen
          />
        </div>
      </ContentWrapper>
    </div>
  );
};

export default FreeMoviePlayer;