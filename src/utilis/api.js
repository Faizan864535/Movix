import axios from "axios";

const BASE_URL = "https://api.themoviedb.org/3";
const TMDB_TOKEN = import.meta.env.VITE_APP_TMDB_TOKEN;

const headers = {
    Authorization: "Bearer " + TMDB_TOKEN,
};

export const fetchDataFromApi = async (url, params) => {
    try {
        const { data } = await axios.get(BASE_URL + url, {
            headers,
            params,
        });
        return data;
    } catch (err) {
        console.log(err);
        return err;
    }
};

// This is the first layer that first sends
// request to TMBD


// const base-url = "https://api.themoviedb.org/" is the movie data website.
// const TMBD-token = import.ENV (means personal api)
// const headers = {
//  autho : "bearer" + TMBD_TOKEN (personal api)
// }

// Layer 2: 
// useFetch layer 1 ko react kai andar use karnai kai 
// layek banata hai.





