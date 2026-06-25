import axios from "axios";

export const fetchTopHeadlines = async (apiKey) => {
  const response = await axios.get(
    `https://newsapi.org/v2/top-headlines?country=us&apiKey=${apiKey}`
  );
  return response.data.articles || [];
};