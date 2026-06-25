import React, { useEffect, useState } from "react";
import { useStore } from "../store/useStore";
import { searchMoviesByGenre } from "../services/movieApi";
import MovieCard from "../components/MovieCard";
import MovieModal from "../components/MovieModal";

const GENRE_KEYWORDS = {
  action: "Batman",
  drama: "The Godfather",
  romance: "Titanic",
  thriller: "Inception",
  western: "Django",
  horror: "Conjuring",
  fantasy: "Harry Potter",
  music: "Whiplash",
  fiction: "Avatar"
};

const Movies = () => {
  const categories = useStore((state) => state.categories);
  const [movieMap, setMovieMap] = useState({});
  const [selectedMovieId, setSelectedMovieId] = useState(null);
  const apiKey = "e030600a";

  useEffect(() => {
    categories.forEach((genre) => {
      const searchQuery = GENRE_KEYWORDS[genre] || genre;
      searchMoviesByGenre(searchQuery, apiKey)
        .then((list) => {
          setMovieMap((prev) => ({ ...prev, [genre]: list.slice(0, 4) }));
        })
        .catch((err) => console.error(err));
    });
  }, [categories]);

  return (
    <div className="min-h-screen bg-black text-white p-8 font-sans">
      <div className="flex justify-between items-center mb-12">
        <h1 className="text-3xl font-serif text-green-500 tracking-wider">Super app</h1>
        <div className="w-10 h-10 rounded-full bg-neutral-800 border border-neutral-700 shadow-md flex items-center justify-center font-bold text-xs text-green-400">
          U
        </div>
      </div>

      <h2 className="text-xl font-medium tracking-wide text-neutral-300 mb-8">
        Entertainment according to your choice
      </h2>

      <div className="space-y-10">
        {categories.map((genre) => (
          <div key={genre} className="space-y-4">
            <h3 className="text-lg font-bold tracking-wider capitalize text-neutral-400">
              {genre}
            </h3>
            <div className="flex flex-row gap-6 overflow-x-auto pb-4 scrollbar-thin scrollbar-thumb-neutral-800 scrollbar-track-transparent">
              {movieMap[genre]?.map((movie) => (
                <MovieCard
                  key={movie.imdbID}
                  movie={movie}
                  onClick={() => setSelectedMovieId(movie.imdbID)}
                />
              ))}
              {(!movieMap[genre] || movieMap[genre].length === 0) && (
                <div className="text-sm text-neutral-600 animate-pulse py-4">
                  Fetching dynamic updates...
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {selectedMovieId && (
        <MovieModal
          imdbID={selectedMovieId}
          onClose={() => setSelectedMovieId(null)}
        />
      )}
    </div>
  );
};

export default Movies;