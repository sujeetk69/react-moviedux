import React from "react";

export default function MovieCard({ movie, isWatchlisted, toggleWatchlist }) {

    const handleNoImageError = (e) => {
        e.target.src = "images/default.jpg";
    }

    const getRatingClass = (rating) => {
        if (rating > 7)
            return "rating-good";
        if (rating > 5)
            return "rating-ok";
        return "rating-bad";
    }

    return (
        <div className="movie-card" key={movie.id}>
            <img
                src={`images/${movie.image}`}
                alt={movie.title}
                onError={handleNoImageError}/>
            <div className="movie-card-info">
                <h3 className="movie-card-title">{movie.title}</h3>
                <div>
                    <p className="movie-card-genre">{movie.genre}</p>
                    <p className={`movie-card-rating ${getRatingClass(movie.rating)}`}>{movie.rating}</p>
                </div>
                <label className="switch">
                    <input type="checkbox" checked={isWatchlisted} onChange={() => toggleWatchlist(movie.id)}/>
                    <span className="slider">
                        <span className="slider-label">
                            {isWatchlisted ? "Remove from Watchlist" : "Add to Watchlist"}
                        </span>
                    </span>
                </label>
            </div>
        </div>
    )
}