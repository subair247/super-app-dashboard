import axios from "axios";

export const searchMoviesByGenre = async (genre, apiKey) => {
  const response = await axios.get(
    `https://www.omdbapi.com/?s=${encodeURIComponent(genre)}&type=movie&apikey=${apiKey}`
  );
  return response.data.Search || [];
};

export const fetchMovieDetails = async (imdbID, apiKey) => {
  const response = await axios.get(
    `https://www.omdbapi.com/?i=${imdbID}&plot=full&apikey=${apiKey}`
  );
  return response.data;
};