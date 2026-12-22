import { useState, useEffect } from "react";
import { AiOutlineHeart, AiFillHeart } from "react-icons/ai";
import { toggleLike, isLiked } from "../../utilis/likedMovies";
import "./style.scss";

const LikeButton = ({ data, mediaType }) => {
  const [liked, setLiked] = useState(false);
   
  // On App load chk any movie already liked or not;
  useEffect(() => {
    setLiked(isLiked(data?.id));
  }, [data?.id]);

  // when movie like/unlike button bhi update ho
  useEffect(() => {
    const handleUpdate = () => setLiked(isLiked(data?.id));
    window.addEventListener("likedMoviesUpdated", handleUpdate);
    return () => window.removeEventListener("likedMoviesUpdated" , handleUpdate);
  }, [data?.id]);

  if (!data?.id) return null;
  
  const handleClick = (e) => {
    e.stopPropagation();
    e.preventDefault();
    
    toggleLike({
      id: data.id,
      title: data.title || data.name,
      poster: `https://image.tmdb.org/t/p/w200${data.poster_path}`,
      media_type: data.media_type || mediaType,
    });

    window.dispatchEvent(new Event("likedMoviesUpdated"));
  };

  return (
    <button type="button" 
      className={`likeBtn ${liked ? "active" : ""}`}
      onClick = {handleClick}
      title={liked ? "Unlike" : "Like"}
      >
      {liked ? <AiFillHeart /> : <AiOutlineHeart />}
    </button>
  );
};

export default LikeButton;
