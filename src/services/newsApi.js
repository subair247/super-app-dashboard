import axios from "axios";

export const fetchNews = async () => {
  try {
    const response = await axios.get("https://baconipsum.com/api/?type=all-meat&paras=3");
    
    return {
      title: "Tech Innovation & Web Development Trends Set for 2026",
      description: response.data[0] || "Exploring new modular UI structures, reactive state handling optimizations, and the massive growth of responsive framework application suites globally.",
      urlToImage: "https://picsum.photos/800/600",
      publishedAt: new Date().toLocaleDateString()
    };
  } catch (error) {
    return {
      title: "Breaking Technology Report",
      description: "Global networks report optimal load speeds as developers roll out modular interface systems using optimized Tailwind design systems.",
      urlToImage: "https://picsum.photos/800/600",
      publishedAt: new Date().toLocaleDateString()
    };
  }
};