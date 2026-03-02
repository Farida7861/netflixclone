import React, { useEffect, useState } from "react";

function UpcomingMovies() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [loadingDetails, setLoadingDetails] = useState(false); // Track movie details loading state

  const Api_key = "0b378a0597d810f0568cefb2b7831a85"; // Your TMDb API key

  useEffect(() => {
    console.log("Fetching upcoming movies...");
    // Fetching upcoming movies from the API
    fetch(
      `https://api.themoviedb.org/3/movie/upcoming?api_key=${Api_key}&language=en-US&page=1`
    )
      .then((response) => response.json())
      .then((data) => {
        console.log("API Response:", data); // Log the entire response to check its contents
        if (data.results) {
          setMovies(data.results); // Store fetched movie data if available
        } else {
          console.error("No movies found in the API response.");
        }
        setLoading(false); // Stop loading once data is fetched
      })
      .catch((error) => {
        console.error("Error fetching data:", error);
        setLoading(false); // Stop loading if there's an error
      });
  }, []); // Api_key is a constant, no need to include in the dependency array

  // Handling movie click to fetch detailed information
  const handleMovieClick = (movieId) => {
    console.log("Movie clicked with ID:", movieId);
    setLoadingDetails(true); // Start loading movie details

    // Fetch movie details when a movie is clicked
    fetch(
      `https://api.themoviedb.org/3/movie/${movieId}?api_key=${Api_key}&language=en-US`
    )
      .then((response) => response.json())
      .then((data) => {
        setSelectedMovie(data); // Set selected movie details in state
        setLoadingDetails(false); // Stop loading details once data is fetched
      })
      .catch((error) => {
        console.error("Error fetching movie details:", error);
        setLoadingDetails(false); // Stop loading details if there's an error
      });
  };

  return (
    <div className="upcoming-movies">
      {loading ? (
        <p>Loading...</p> // Show loading message while fetching data
      ) : (
        <div className="movies-list">
          {Array.isArray(movies) && movies.length === 0 ? (
            <p>No movies found!</p> // Show if no movies are found
          ) : (
            movies.map((movie) => (
              <div
                key={movie.id}
                className="movie-card"
                onClick={() => handleMovieClick(movie.id)} // Trigger movie click
                style={{
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  marginBottom: "15px",
                }}
              >
                <img
                  src={
                    movie.poster_path
                      ? `https://image.tmdb.org/t/p/w300${movie.poster_path}` // Smaller size for poster
                      : "/path/to/default-image.jpg" // Fallback image if poster not available
                  }
                  alt={movie.title}
                  className="movie-image" // Apply the smaller image class
                  style={{ width: "60px", height: "90px", borderRadius: "5px" }} // Styling the small poster
                />
                <div>
                  <h3 style={{ fontSize: "14px", margin: 0 }}>{movie.title}</h3>
                  <p style={{ fontSize: "12px", margin: 0 }}>
                    Rating: {movie.vote_average}
                  </p>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* Display detailed movie info if a movie is selected */}
      {selectedMovie && (
        <div className="movie-details">
          {loadingDetails ? (
            <p>Loading movie details...</p> // Show loading message for movie details
          ) : (
            <>
              <img
                src={`https://image.tmdb.org/t/p/w500${selectedMovie.poster_path}`}
                alt={selectedMovie.title}
                className="movie-image-large" // Apply the larger image class
                style={{
                  width: "200px",
                  borderRadius: "10px",
                  marginBottom: "20px",
                }}
              />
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
            </>
          )}
        </div>
      )}
    </div>
  );
}

export default UpcomingMovies;
