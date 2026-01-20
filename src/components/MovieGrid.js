import React, { useState } from "react";
import "../styles.css";
import MovieCard from "./MovieCard";

const MovieGrid = ({ movies, watchlist, toggleWatchlist }) => {
    const [searchTerm, setSearchTerm] = useState("");
    const [genreFilter, setGenreFilter] = useState("All Genres");
    const [ratingFilter, setRatingFilter] = useState("All Ratings");

    const handleSearchChange = (event) => {
        setSearchTerm(event.target.value);
    }

    const handleGenreChange = (event) => {
        setGenreFilter(event.target.value);
    }

    const handleRatingChange = (event) => {
        setRatingFilter(event.target.value);
    }

    const filteredMovies = movies.filter((movie) => {
        const searchMatch = movie.title.toLowerCase().includes(searchTerm.toLowerCase());
        let ratingMatch = true;
        if (ratingFilter.toLowerCase() === "good") {
            ratingMatch = movie.rating > 7;
        } else if (ratingFilter.toLowerCase() === "ok") {
            ratingMatch = movie.rating <= 7 && movie.rating > 5;
        } else if (ratingFilter.toLowerCase() === "bad") {
            ratingMatch = movie.rating <= 5;
        }
        const genreMatch = genreFilter === "All Genres" ? true : movie.genre.toLowerCase() === genreFilter.toLowerCase();
        return searchMatch && ratingMatch && genreMatch;
    });


    return (
        <div>
            <input className="search-input"
                   placeholder="Search by title"
                   value={searchTerm}
                   onChange={handleSearchChange}/>

            <div className="filter-bar">
                <div className="filter-slot">
                    <select className="filter-dropdown" onChange={handleGenreChange}>
                        <option>All Genres</option>
                        <option>Action</option>
                        <option>Horror</option>
                        <option>Fantasy</option>
                        <option>Drama</option>
                    </select>
                </div>

                <div className="filter-slot">
                    <select className="filter-dropdown" onChange={handleRatingChange}>
                        <option>All Ratings</option>
                        <option>Good</option>
                        <option>Ok</option>
                        <option>Bad</option>
                    </select>
                </div>
            </div>

            <div className="movies-grid">
                {
                    filteredMovies.map((movie) => (
                        <MovieCard movie={movie} toggleWatchlist={toggleWatchlist} isWatchlisted={watchlist.includes(movie.id)} key={movie.id}></MovieCard>
                    ))
                }
            </div>
        </div>
    );
};

export default MovieGrid;
