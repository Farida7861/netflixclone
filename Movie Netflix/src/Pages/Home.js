import React, { useState, useEffect } from "react";
import "./Home.css"; // Your styling file

const Home = () => {
  const [movies, setMovies] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [popularMovies, setPopularMovies] = useState([]);
  const [topRatedMovies, setTopRatedMovies] = useState([]);
  const [upcomingMovies, setUpcomingMovies] = useState([]);

  const Api_key = "0b378a0597d810f0568cefb2b7831a85";

  const fetchMovies = async () => {
    setIsLoading(true);
    let url = `https://api.themoviedb.org/3/movie/popular?api_key=${Api_key}&language=en-US&page=1`;

    try {
      const response = await fetch(url);
      const data = await response.json();
      setMovies(data.results);
      setIsLoading(false);
    } catch (error) {
      setError("Error fetching movies");
      setIsLoading(false);
    }
  };

  const fetchMovieCategories = async () => {
    try {
      const popularResponse = await fetch(
        `https://api.themoviedb.org/3/movie/popular?api_key=${Api_key}&language=en-US&page=1`
      );
      const popularData = await popularResponse.json();
      setPopularMovies(popularData.results);

      const topRatedResponse = await fetch(
        `https://api.themoviedb.org/3/movie/top_rated?api_key=${Api_key}&language=en-US&page=1`
      );
      const topRatedData = await topRatedResponse.json();
      setTopRatedMovies(topRatedData.results);

      const upcomingResponse = await fetch(
        `https://api.themoviedb.org/3/movie/upcoming?api_key=${Api_key}&language=en-US&page=1`
      );
      const upcomingData = await upcomingResponse.json();
      setUpcomingMovies(upcomingData.results);
    } catch (error) {
      setError("Error fetching categories");
    }
  };

  useEffect(() => {
    fetchMovies();
    fetchMovieCategories();
  }, []);

  const handleMovieClick = (movieId) => {
    const movie = movies.find((movie) => movie.id === movieId);
    setSelectedMovie(movie);
  };

  return (
    <div className="home">
      {/* Navbar */}
      <div className="navbar">
        <h1>Movie List</h1>
      </div>

      {/* Loading Indicator */}
      {isLoading && <p>Loading...</p>}

      {/* Error Message */}
      {error && <p className="error">{error}</p>}

      {/* Movie Results */}
      <div className="movies-list">
        {movies.length === 0 && !isLoading && !error && <p>No results found</p>}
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
        </div>
      )}

      <div className="movie-categories">
        {/* Popular Movies */}
        <div className="movie-category">
          <h2>Popular Movies</h2>
          <div className="movie-list">
            {popularMovies.map((movie) => (
              <div
                key={movie.id}
                className="movie-item"
                onClick={() => handleMovieClick(movie.id)}
              >
                <img
                  src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                  alt={movie.title}
                />
                <p>{movie.title}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="movie-category">
          <h2>Top Rated Movies</h2>
          <div className="movie-list">
            {topRatedMovies.map((movie) => (
              <div
                key={movie.id}
                className="movie-item"
                onClick={() => handleMovieClick(movie.id)}
              >
                <img
                  src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                  alt={movie.title}
                />
                <p>{movie.title}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="movie-category">
          <h2>Upcoming Movies</h2>
          <div className="movie-list">
            {upcomingMovies.map((movie) => (
              <div
                key={movie.id}
                className="movie-item"
                onClick={() => handleMovieClick(movie.id)}
              >
                <img
                  src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                  alt={movie.title}
                />
                <p>{movie.title}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
