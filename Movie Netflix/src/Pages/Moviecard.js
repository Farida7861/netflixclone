import React from "react";

const MovieCard = ({ movie }) => {
  return (
    <div className="movie-card bg-gray-800 text-white rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition duration-300 ease-in-out transform hover:scale-105 max-w-xs mx-auto">
      <div className="relative">
        <img
          src={
            movie.poster_path
              ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
              : "https://via.placeholder.com/500"
          }
          alt={movie.title}
          className="w-48 h-72 object-cover mx-auto"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black opacity-60"></div>
      </div>

      <div className="p-4">
        <h3 className="text-lg font-semibold truncate">{movie.title}</h3>
        <p className="text-yellow-400 font-medium mt-2">
          ⭐ {movie.vote_average}
        </p>

        {movie.release_date && (
          <p className="text-sm text-gray-400 mt-1">
            Released: {movie.release_date.split("-").reverse().join("/")}
          </p>
        )}

        {movie.overview && (
          <p className="text-sm text-gray-300 mt-2 line-clamp-3">
            {movie.overview}
          </p>
        )}
      </div>
    </div>
  );
};

export default MovieCard;
