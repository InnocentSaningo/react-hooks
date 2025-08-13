import React from "react";

const MovieCard = ({ movie }) => {
  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
      <img
        src={movie.posterURL}
        alt={movie.title}
        className="w-full h-64 object-cover"
      />
      <div className="p-4">
        <div className="flex justify-between items-center mb-2">
          <h3 className="text-xl font-bold text-gray-800">{movie.title}</h3>
          <span className="bg-yellow-400 text-gray-800 font-bold px-2 py-1 rounded-full text-sm">
            {movie.rating}/5
          </span>
        </div>
        <p className="text-gray-600">{movie.description}</p>
      </div>
    </div>
  );
};

export default MovieCard;
