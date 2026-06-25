import React from "react";

const MovieCard = ({ movie, onClick }) => {
  return (
    <div
      onClick={onClick}
      className="flex-shrink-0 w-44 bg-neutral-900 rounded-xl overflow-hidden cursor-pointer transition-all duration-300 transform hover:scale-105 hover:shadow-[0_0_20px_rgba(236,72,153,0.3)] border border-neutral-800 group"
    >
      <div className="h-60 w-full overflow-hidden bg-neutral-800">
        <img
          src={movie.Poster !== "N/A" ? movie.Poster : "https://via.placeholder.com/300x450?text=No+Poster"}
          alt={movie.Title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
      </div>
      <div className="p-3">
        <h4 className="text-sm font-bold truncate tracking-wide text-neutral-100 group-hover:text-green-400">
          {movie.Title}
        </h4>
        <p className="text-xs text-neutral-400 mt-1">{movie.Year}</p>
      </div>
    </div>
  );
};

export default MovieCard;