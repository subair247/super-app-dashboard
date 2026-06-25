import React, { useEffect, useState } from "react";
import { fetchMovieDetails } from "../services/movieApi";

const MovieModal = ({ imdbID, onClose }) => {
  const [details, setDetails] = useState(null);
  const apiKey = "e030600a";

  useEffect(() => {
    fetchMovieDetails(imdbID, apiKey)
      .then((data) => setDetails(data))
      .catch((err) => console.error(err));
  }, [imdbID]);

  if (!details) {
    return (
      <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center">
        <div className="text-white text-xl animate-pulse">Loading Details...</div>
      </div>
    );
  }

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto animate-fade-in"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-neutral-900 text-white rounded-3xl max-w-3xl w-full overflow-hidden shadow-2xl relative flex flex-col md:flex-row border border-neutral-800"
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 bg-black/50 hover:bg-neutral-800 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold z-10 transition duration-200"
        >
          ✕
        </button>

        <div className="w-full md:w-2/5 h-80 md:h-auto bg-neutral-800">
          <img
            src={details.Poster !== "N/A" ? details.Poster : "https://via.placeholder.com/300x450?text=No+Poster"}
            alt={details.Title}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="w-full md:w-3/5 p-8 flex flex-col justify-between space-y-6">
          <div>
            <h2 className="text-3xl font-black tracking-tight text-neutral-100">{details.Title}</h2>
            <div className="flex flex-wrap gap-2 my-3">
              {details.Genre.split(",").map((g) => (
                <span key={g} className="bg-neutral-800 text-neutral-300 px-3 py-1 rounded-full text-xs font-semibold">
                  {g.trim()}
                </span>
              ))}
            </div>
            <p className="text-sm text-neutral-400 font-medium mt-4 leading-relaxed">
              {details.Plot}
            </p>
          </div>

          <div className="border-t border-neutral-800 pt-4 space-y-2 text-xs text-neutral-400 font-medium">
            <p><strong className="text-neutral-200">Cast:</strong> {details.Actors}</p>
            <div className="grid grid-cols-2 gap-2 pt-2">
              <p><strong className="text-neutral-200">Rating:</strong> ⭐ {details.imdbRating}</p>
              <p><strong className="text-neutral-200">Runtime:</strong> ⏱️ {details.Runtime}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieModal;