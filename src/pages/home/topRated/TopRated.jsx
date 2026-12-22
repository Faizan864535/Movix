import React, { useState } from "react";
import SwitchTabs from "../../../components/switchTabs/switchTabs";
import ContentWrapper from "../../../components/contentWrapper/ContentWrapper";
import useFetch from "../../../hooks/useFetch";
import Carousel from "../../../components/carousel/Carousel";
import { HiColorSwatch } from "react-icons/hi";

function TopRated() {
  const [endPoint, setEndPoint] = useState("movie");
  const { data, loading } = useFetch(`/${endPoint}/popular`);
  
  const onTabChange = (tab) => {
    setEndPoint(tab === "Movies" ? "movie" : "tv");
  };

  return (
    <div className="carouselSection">
      <ContentWrapper>
        <div className="flex-bar">
          <span style={{color:"white" , fontWeight:500}}>Top Rated</span>
          {/* making dynamic content */}
          <SwitchTabs data={["Movie", "TV"]} onTabChange={onTabChange} />
        </div>
      </ContentWrapper>
        
      <Carousel data={data?.results} loading={loading} endPoint={endPoint} />
    </div>
  );
}

export default TopRated;
