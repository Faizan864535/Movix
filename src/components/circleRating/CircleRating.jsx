import React from "react";
import { CircularProgressbar, buildStyles } from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";

import "./style.scss";

const CircleRating = ({ rating }) => {
    return (
        <div className="circleRating">
            <CircularProgressbar
                value={rating}
                maxValue={10} // Max value agr hm nhi denge to ye by default 100 mein se count karta h
                text={rating}
                styles={buildStyles({
                    pathColor:
                        rating < 5 ? "red" : rating < 7 ? "orange" : "green",
                })}
            />
        </div>
    );
};

const genresCall = async () => {
    let promises = [];
    let endPoints = ["tv" , "movie"];
    let allGenres = {}

    endPoints.array.forEach((url) => {
     promises.push(fetchDataFromApi(`/genre/${url}/list`))
    });

    const data = await Promise.all(promises)
    data.map(({genres}) => {
        return genres.map((item) => {allGenres(item.id)})
    }) 
}


export default CircleRating;