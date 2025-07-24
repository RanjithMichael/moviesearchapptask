import axios from 'axios';

const API_KEY = 'YOUR_API_KEY';
const BASE_URL = 'https://www.omdbapi.com/';

export const fetchMovies = async (search, page = 1, type = '') => {
  const res = await axios.get(BASE_URL, {
    params: { s: search, page, type, apikey: API_KEY },
  });
  return res.data;
};

export const fetchMovieDetails = async (imdbID) => {
  const res = await axios.get(BASE_URL, {
    params: { i: imdbID, plot: 'full', apikey: API_KEY },
  });
  return res.data;
};
