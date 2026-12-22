import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "./style.scss";

import ContentWrapper from "../../components/contentWrapper/ContentWrapper";
import Spinner from "../../components/spinner/spinner";

const stripHtml = (html) => {
  if (!html) return "";
  const text = Array.isArray(html) ? html.join(" ") : html;
  return text.replace(/<[^>]*>/g, "");
};

const ClassicPlayer = () => {
  const { identifier } = useParams();
  const [meta, setMeta] = useState(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    setLoading(true);
    setNotFound(false);
    fetch(`https://archive.org/metadata/${identifier}`)
      .then((res) => res.json())
      .then((data) => {
        if (!data || !data.metadata) setNotFound(true);
        else setMeta(data);
      })
      .catch(() => setNotFound(true))
      .finally(() => setLoading(false));
  }, [identifier]);

  if (loading) {
    return (
      <div className="classicPlayerPage">
        <Spinner initial={true} />
      </div>
    );
  }

  if (notFound) {
    return (
      <div className="classicPlayerPage">
        <ContentWrapper>
          <span className="backBtn" onClick={() => navigate(-1)}>&larr; Back</span>
          <span className="resultNotFound">Movie couldn't be loaded.</span>
        </ContentWrapper>
      </div>
    );
  }

  const title = meta?.metadata?.title || identifier;
  const year = meta?.metadata?.year;
  const description = stripHtml(meta?.metadata?.description);

  return (
    <div className="classicPlayerPage">
      <ContentWrapper>
        <span className="backBtn" onClick={() => navigate(-1)}>
          &larr; Back to Classics
        </span>
        <h1 className="playerTitle">
          {title} {year && <span className="year">({year})</span>}
        </h1>

        <div className="playerFrame">
          <iframe
            src={`https://archive.org/embed/${identifier}`}
            title={title}
            width="100%"
            height="100%"
            frameBorder="0"
            allowFullScreen
          />
        </div>
        
        {description && <p className="playerDescription">{description}</p>}
         
        <p className="playerSource">
          Streaming from the{" "}
          <a href={`https://archive.org/details/${identifier}`} target="_blank" rel="noopener noreferrer">
            Internet Archive
          </a>{" "}
          — public domain.
        </p>
      </ContentWrapper>
    </div>
  );
};

export default ClassicPlayer;