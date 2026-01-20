import React from "react";
import "../styles.css";

const Header = () => {
    let appName = "Moviedux";
    return (
        <div className="header">
            <img className="logo" src="logo.png" alt="Moviedux" />
            <h2 className="app-subtitle">
                Welcome to {appName}, It's movie time, Yay!!!
            </h2>
        </div>
    );
};

export default Header;
