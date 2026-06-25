import React, { useEffect, useState } from "react";
import { fetchTopHeadlines } from "../services/newsApi";

const NewsWidget = () => {
  const [articles, setArticles] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const apiKey = "bf25eca26b5c4df7b499b6c82f656904";

  useEffect(() => {
    fetchTopHeadlines(apiKey)
      .then((data) => setArticles(data.filter(a => a.urlToImage && a.description)))
      .catch((err) => console.error(err));
  }, []);

  useEffect(() => {
    if (articles.length === 0) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % articles.length);
    }, 2000);
    return () => clearInterval(interval);
  }, [articles]);

  if (articles.length === 0) {
    return (
      <div className="bg-neutral-900 rounded-3xl p-6 h-full flex items-center justify-center text-xl text-white">
        Loading News...
      </div>
    );
  }

  const activeArticle = articles[currentIndex];

  return (
    <div className="bg-white text-black rounded-3xl overflow-hidden shadow-2xl flex flex-col h-full relative font-sans group">
      <div className="h-3/5 w-full relative overflow-hidden">
        <img
          src={activeArticle.urlToImage}
          alt="news"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-90" />
        <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
          <h3 className="text-xl font-bold leading-snug line-clamp-2">
            {activeArticle.title}
          </h3>
          <p className="text-xs text-neutral-300 mt-2">
            2-20-2023 | 07:35 PM
          </p>
        </div>
      </div>
      <div className="p-6 flex-grow overflow-y-auto text-neutral-700 text-sm leading-relaxed scrollbar-thin">
        <p className="line-clamp-6">{activeArticle.description}</p>
      </div>
    </div>
  );
};

export default NewsWidget;