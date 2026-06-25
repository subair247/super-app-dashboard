import React, { useEffect, useState } from "react";

const NewsWidget = () => {
  const [articles, setArticles] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    setArticles([
      {
        title: "Tech Innovation & Web Development Trends Set for 2026",
        description: "Exploring new modular UI structures, reactive state handling optimizations, and the massive growth of responsive framework application suites globally. Developers prioritize clean architectures.",
        urlToImage: "https://picsum.photos/800/600"
      },
      {
        title: "The Future of MERN Stack and Cloud Architectures",
        description: "As cloud hosting options expand, full-stack developers focus heavily on database security, optimized API routing frameworks, and seamless client-side persistence strategies.",
        urlToImage: "https://picsum.photos/800/601"
      }
    ]);
  }, []);

  useEffect(() => {
    if (articles.length === 0) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % articles.length);
    }, 4000);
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