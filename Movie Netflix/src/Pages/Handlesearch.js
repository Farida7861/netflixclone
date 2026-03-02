import axios from "axios";

// API Key (Replace with your actual key)
const Api_key = "0b378a0597d810f0568cefb2b7831a85";

// handleSearch function to fetch movies based on search query
export const handleSearch = async (
  searchQuery,
  setMovies,
  setIsLoading,
  setError
) => {
  if (!searchQuery.trim()) {
    return; // If search query is empty, do nothing
  }

  setIsLoading(true); // Set loading state to true when search starts
  setError(null); // Reset any previous errors

  const url = `https://api.themoviedb.org/3/search/movie?api_key=${Api_key}&query=${searchQuery}&language=en-US&page=1`;

  try {
    const response = await axios.get(url);

    if (response.data.results.length === 0) {
      setError("No results found for your search."); // If no results found
    }

    setMovies(response.data.results); // Set the movie state with the results
    setIsLoading(false); // Turn off loading
  } catch (err) {
    console.error("Error fetching movies:", err);
    setError("Failed to fetch movies. Please try again later."); // Handle error if API fails
    setIsLoading(false); // Turn off loading
  }
};
