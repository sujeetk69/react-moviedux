import MovieCard from "./MovieCard";

export default function Watchlist({ movies, watchlist, toggleWatchlist }) {
    return (
        <div className="watchlist">
            {
                watchlist.map((movieId) => (
                    <MovieCard
                        movie={movies.find(movie => movie.id === movieId)}
                        isWatchlisted={true}
                        toggleWatchlist={toggleWatchlist}/>
                ))
            }
        </div>
    )
}