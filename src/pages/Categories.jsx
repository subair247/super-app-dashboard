import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useStore } from "../store/useStore";

const AVAILABLE_GENRES = [
  { id: "action", name: "Action", color: "bg-orange-600", border: "border-orange-500", image: "https://images.unsplash.com/photo-1534447677768-be436bb09401?w=400" },
  { id: "drama", name: "Drama", color: "bg-purple-500", border: "border-purple-400", image: "https://images.unsplash.com/photo-1505686994434-e3cc5abf1330?w=400" },
  { id: "romance", name: "Romance", color: "bg-green-600", border: "border-green-500", image: "https://images.unsplash.com/photo-1518199266791-5375a83190b7?w=400" },
  { id: "thriller", name: "Thriller", color: "bg-blue-400", border: "border-blue-300", image: "https://images.unsplash.com/photo-1478760329108-5c3ed9d495a0?w=400" },
  { id: "western", name: "Western", color: "bg-amber-800", border: "border-amber-700", image: "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=400" },
  { id: "horror", name: "Horror", color: "bg-indigo-600", border: "border-indigo-500", image: "https://images.unsplash.com/photo-1509248961158-e54f6934749c?w=400" },
  { id: "fantasy", name: "Fantasy", color: "bg-pink-500", border: "border-pink-400", image: "https://images.unsplash.com/photo-1514894780887-121968d00567?w=400" },
  { id: "music", name: "Music", color: "bg-red-500", border: "border-red-400", image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=400" },
  { id: "fiction", name: "Fiction", color: "bg-emerald-500", border: "border-emerald-400", image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400" }
];

const Categories = () => {
  const categories = useStore((state) => state.categories);
  const toggleCategory = useStore((state) => state.toggleCategory);
  const navigate = useNavigate();
  const [showError, setShowError] = useState(false);

  const handleNextPage = () => {
    if (categories.length < 3) {
      setShowError(true);
      return;
    }
    setShowError(false);
    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen bg-black text-white p-12 flex flex-col md:flex-row justify-between gap-12 font-sans">
      <div className="w-full md:w-2/5 flex flex-col justify-between space-y-8">
        <div>
          <h1 className="text-4xl font-serif text-green-500 tracking-wider mb-12">Super app</h1>
          <h2 className="text-5xl font-bold font-sans leading-tight tracking-wide max-w-md">
            Choose your entertainment category
          </h2>
        </div>

        <div className="flex flex-wrap gap-3 my-6">
          {categories.map((catId) => {
            const cat = AVAILABLE_GENRES.find((g) => g.id === catId);
            return (
              <span
                key={catId}
                className="bg-green-600 text-white px-4 py-2 rounded-full text-sm font-semibold flex items-center space-x-2"
              >
                <span>{cat?.name}</span>
                <button
                  onClick={() => toggleCategory(catId)}
                  className="text-emerald-200 hover:text-white ml-2 text-xs font-bold"
                >
                  X
                </button>
              </span>
            );
          })}
        </div>

        <div className="h-8">
          {showError && categories.length < 3 && (
            <p className="text-red-500 flex items-center text-sm gap-2 animate-pulse">
              <span>⚠️</span> Minimum 3 categories required
            </p>
          )}
        </div>
      </div>

      <div className="w-full md:w-3/5 flex flex-col justify-between items-end gap-8">
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 w-full">
          {AVAILABLE_GENRES.map((genre) => {
            const isSelected = categories.includes(genre.id);
            return (
              <div
                key={genre.id}
                onClick={() => toggleCategory(genre.id)}
                className={`${genre.color} ${isSelected ? 'ring-4 ring-green-400 border-transparent' : 'border-2 ' + genre.border} rounded-2xl p-4 flex flex-col justify-between aspect-square cursor-pointer transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-lg`}
              >
                <h3 className="text-xl font-bold tracking-wide">{genre.name}</h3>
                <img
                  src={genre.image}
                  alt={genre.name}
                  className="w-full h-2/3 object-cover rounded-lg shadow-inner mt-2 pointer-events-none"
                />
              </div>
            );
          })}
        </div>

        <button
          onClick={handleNextPage}
          className="bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-8 rounded-full transition duration-200 text-sm tracking-wide shadow-md"
        >
          Next Page
        </button>
      </div>
    </div>
  );
};

export default Categories;