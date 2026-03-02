import React, { useEffect, useState } from "react";
import "./PopularMovies.css";

function PopularMovies() {
  const [movies, setMovies] = useState([]);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const Api_key = "0b378a0597d810f0568cefb2b7831a85"; // Your TMDB API key

  useEffect(() => {
    fetch(
      `https://api.themoviedb.org/3/movie/popular?api_key=${Api_key}&language=en-US&page=1`
    )
      .then((response) => response.json())
      .then((data) => setMovies(data.results))
      .catch((error) => console.error("Error fetching movies:", error));
  }, []);

  const handleMovieClick = async (movieId) => {
    try {
      const movieResponse = await fetch(
        `https://api.themoviedb.org/3/movie/${movieId}?api_key=${Api_key}&language=en-US`
      );
      const movieData = await movieResponse.json();

      const castResponse = await fetch(
        `https://api.themoviedb.org/3/movie/${movieId}/credits?api_key=${Api_key}&language=en-US`
      );
      const castData = await castResponse.json();

      setSelectedMovie({ ...movieData, cast: castData.cast.slice(0, 6) });
    } catch (error) {
      console.error("Error fetching movie details:", error);
    }
  };

  return (
    <div className="popular-movies">
      <div className="movies-list">
        {movies.map((movie) => (
          <div
            key={movie.id}
            className="movie-card"
            onClick={() => handleMovieClick(movie.id)}
          >
            <img
              src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
              alt={movie.title}
              className="movie-image"
            />
            <h3>{movie.title}</h3>
          </div>
        ))}
      </div>

      {selectedMovie && (
        <div className="movie-details-box">
          <div className="movie-top-section">
            <div className="details">
              <h2>{selectedMovie.title}</h2>
              <p>
                <strong>Rating:</strong> {selectedMovie.vote_average}
              </p>
              <p>
                <strong>Runtime:</strong> {selectedMovie.runtime} mins
              </p>
              <p>
                <strong>Release Date:</strong> {selectedMovie.release_date}
              </p>
              <p>
                <strong>Overview:</strong> {selectedMovie.overview}
              </p>
            </div>
            <img
              src={`https://image.tmdb.org/t/p/w500${selectedMovie.poster_path}`}
              alt={selectedMovie.title}
              className="movie-image-large"
            />
          </div>

          <div className="cast-section">
            <h3>Cast</h3>
            <div className="cast-list">
              {selectedMovie.cast.map((actor) => (
                <div key={actor.id} className="cast-card">
                  <img
                    src={`https://image.tmdb.org/t/p/w500${actor.profile_path}`}
                    alt={actor.name}
                    className="cast-image"
                  />
                  <p>{actor.name}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default PopularMovies;
