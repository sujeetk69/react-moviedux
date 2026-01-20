import "./App.css";
import "./styles.css";
import Header from "./components/Header";
import Footer from "./components/Footer";
import MovieGrid from "./components/MovieGrid";
import Watchlist from "./components/Watchlist";
import Detail from "./components/Detail";

import {
    BrowserRouter as Router,
    Routes,
    Route,
    Link
} from "react-router-dom";
import { useEffect, useState } from "react";

const routesConfig = {
    home: "/",
    watchlist: "/watchlist",
    detail: "/detail",
}

function App() {
    const [ movies, setMovies ] = useState([]);
    const [ watchlist, setWatchlist ] = useState([]);

    useEffect(() => {
        fetch("movies.json")
            .then((response) => response.json())
            .then((data) => {
                setMovies(data);
            });
    }, []);

    function toggleWatchlist(movieId) {
        setWatchlist(prevState => {
            if (prevState.includes(movieId)) {
                return prevState.filter(id => id !== movieId)
            } else {
                return [ movieId, ...prevState ];
            }
        });
    }

    return (
        <div className="App">
            <div className="container">
                <Header></Header>
                <Router>
                    <nav>
                        <ul>
                            <li><Link to={routesConfig.home}>Home</Link></li>
                            <li><Link to={routesConfig.watchlist}>Watchlist</Link></li>
                            <li><Link to={routesConfig.detail}>Detail</Link></li>
                        </ul>
                    </nav>
                    <Routes>
                        <Route
                            path={routesConfig.home}
                            element={<MovieGrid
                                movies={movies}
                                watchlist={watchlist}
                                toggleWatchlist={toggleWatchlist}/>
                            }>
                        </Route>
                        <Route
                            path={routesConfig.watchlist}
                            element={<Watchlist
                                movies={movies}
                                watchlist={watchlist}
                                toggleWatchlist={toggleWatchlist}/>
                            }>
                        </Route>
                        <Route
                            path={routesConfig.detail}
                            element={<Detail title="Detail Title"/>}>
                        </Route>
                    </Routes>
                </Router>
                {/*<MovieGrid></MovieGrid>*/}
            </div>

            <Footer></Footer>
        </div>
    );
}

export default App;
