import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./nano.css";

const Nano = ({ setCategory }) => {
  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      navigate(`/search?q=${searchTerm}`);
    }
  };

  return (
    <nav className="nano">
      <h1 className="logo">MovieDB</h1>
      <div className="nano-links">
        <Link
          to="/popular"
          onClick={() => setCategory("popular")}
          className="nano-link"
        >
          Popular
        </Link>
        <Link
          to="/top-rated"
          onClick={() => setCategory("top_rated")}
          className="nano-link"
        >
          Top Rated
        </Link>
        <Link
          to="/upcoming"
          onClick={() => setCategory("upcoming")}
          className="nano-link"
        >
          Upcoming
        </Link>
      </div>
      <form className="search-form" onSubmit={handleSearch}>
        <input
          type="text"
          placeholder="Search movies..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
        <button type="submit" className="search-button">
          Search
        </button>
      </form>
    </nav>
  );
};

export default Nano;
