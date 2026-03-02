import React, { useEffect, useState } from "react";
import MovieDetails from "./Moviedetails";

function TopRatedMovies() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [cast, setCast] = useState([]);

  const Api_key = "0b378a0597d810f0568cefb2b7831a85";

  useEffect(() => {
    fetch(
      `https://api.themoviedb.org/3/movie/top_rated?api_key=${Api_key}&language=en-US&page=1`
    )
      .then((response) => response.json())
      .then((data) => {
        setMovies(data.results);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching data:", error);
        setLoading(false);
      });
  }, [Api_key]);

  const handleMovieClick = (movieId) => {
    fetch(
      `https://api.themoviedb.org/3/movie/${movieId}?api_key=${Api_key}&language=en-US`
    )
      .then((response) => response.json())
      .then((data) => {
        setSelectedMovie(data);
      })
      .catch((error) => {
        console.error("Error fetching movie details:", error);
      });

    fetch(
      `https://api.themoviedb.org/3/movie/${movieId}/credits?api_key=${Api_key}&language=en-US`
    )
      .then((response) => response.json())
      .then((data) => {
        setCast(data.cast.slice(0, 6));
      })
      .catch((error) => {
        console.error("Error fetching cast details:", error);
      });
  };

  return (
    <div className="top-rated-movies">
      {loading ? (
        <p>Loading...</p>
      ) : (
        <div
          className="movies-list"
          style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}
        >
          {movies.length === 0 ? (
            <p>No movies found!</p>
          ) : (
            movies.map((movie) => (
              <div
                key={movie.id}
                className="movie-card"
                onClick={() => handleMovieClick(movie.id)}
                style={{ cursor: "pointer", width: "200px" }}
              >
                <img
                  src={`https://image.tmdb.org/t/p/w300${movie.poster_path}`}
                  alt={movie.title}
                  style={{ width: "100%", borderRadius: "10px" }}
                />
                <h3>{movie.title}</h3>
              </div>
            ))
          )}
        </div>
      )}

      {selectedMovie && (
        <MovieDetails selectedMovie={selectedMovie} cast={cast} />
      )}
    </div>
  );
}

export default TopRatedMovies;
