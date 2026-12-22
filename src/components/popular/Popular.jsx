import React, { useState } from "react";
import Carousel from "../carousel/Carousel";
import SwitchTabs from "../switchTabs/switchTabs";
import ContentWrapper from "../contentWrapper/ContentWrapper";
import useFetch from "../../hooks/useFetch";

function Popular() {
  const [endPoint, setEndPoint] = useState("movie");
  const { data, loading } = useFetch(`/${endPoint}/popular`);

  const onTabChange = (tab) => {
    setEndPoint(tab === "Movies" ? "movie" : "tv");
  };
  
  return (
    <div className="carouselSection">
      <ContentWrapper>
        <div className="flex-bar">
        <span style={{color:"white" , fontWeight:500}}>What's Popular</span>
        <SwitchTabs data={["Movie", "TV"]} onTabChange={onTabChange} />
        </div>
      </ContentWrapper>

      <Carousel
        data={data?.results}
        loading={loading}
        endPoint={endPoint}
      />
    </div>
  );
}

export default Popular;