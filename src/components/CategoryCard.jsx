import React from "react";

const CategoryCard = ({ genre, isSelected, onClick }) => {
  return (
    <div
      onClick={onClick}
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
};

export default CategoryCard;