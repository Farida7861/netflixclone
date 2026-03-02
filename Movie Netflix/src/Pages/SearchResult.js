import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import MovieCard from "./Moviecard";

const SearchResults = () => {
  const location = useLocation();
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null); // Handle error state
  const query = new URLSearchParams(location.search).get("q"); // Extract the search query from URL

  // Fetch movies when the component mounts or the search query changes
  useEffect(() => {
    if (query) {
      fetchMovies(query);
    }
  }, [query]);

  const fetchMovies = async (searchQuery) => {
    setLoading(true);
    setError(null); // Reset error state on each fetch
    try {
      const response = await fetch(
        `https://api.themoviedb.org/3/search/movie?api_key=0b378a0597d810f0568cefb2b7831a85&query=${searchQuery}`
      );
      const data = await response.json();
      if (data.results) {
        setMovies(data.results); // Set fetched movies to state
      } else {
        setMovies([]); // If no results, set empty array
      }
    } catch (error) {
      setError("Error fetching movies. Please try again later."); // Set error state
    } finally {
      setLoading(false); // Stop loading state
    }
  };

  // Loading state
  if (loading) {
    return <div>Loading...</div>;
  }

  // Error state
  if (error) {
    return <div>{error}</div>;
  }

  return (
    <div className="search-results">
      <h2>Search Results for "{query}"</h2>
      <div className="movie-list grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {movies.length > 0 ? (
          movies.map((movie) => <MovieCard key={movie.id} movie={movie} />)
        ) : (
          <p>No movies found</p>
        )}
      </div>
    </div>
  );
};

export default SearchResults;
