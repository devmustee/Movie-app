import React from "react";

const MovieCard = ({ movie }) => {
  return (
    <div className="p-4 rounded shadow bg-white w-64">
      <img
        src={movie.posterURL}
        alt={movie.title}
        className="w-full h-64 object-cover rounded"
      />
      <h2 className="text-lg font-bold mt-2">{movie.title}</h2>
      <p className="text-sm mt-1">{movie.description}</p>
      <p className="font-semibold mt-1">Rating: {movie.rating}</p>
    </div>
  );
};

export default MovieCard;
