import React from "react";
import { Link } from "react-router-dom";
import "./MovieList.css";

const MovieList = ({ movies }) => {
  return (
    <div className="movie-list">
      {movies.map((movie) => (
        <Link to={`/movie/${movie.id}`} key={movie.id} className="movie-card">
          <div className="movie-card-content">
            <img
              src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
              alt={movie.title}
              className="movie-poster"
            />
            <h3>{movie.title}</h3>
            <p>
              ⭐ {movie.vote_average} | {movie.runtime} min
            </p>
          </div>
        </Link>
      ))}
    </div>
  );
};

export default MovieList;
