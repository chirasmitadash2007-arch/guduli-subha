import React, { useEffect, useState } from 'react';
import '../styles/Hero.css';
import movies from '../data/movies';

/**
 * Hero Component
 * Displays a large featured banner with a background image,
 * title, description, and action buttons.
 */
const Hero = () => {
    const [movie, setMovie] = useState({});

    useEffect(() => {
        // Select a random movie from the trending list to display
        const randomMovie =
            movies.trending[Math.floor(Math.random() * movies.trending.length)];
        setMovie(randomMovie);
    }, []);

    /**
     * Truncate description text if it's too long.
     * @param {string} str - The text to truncate
     * @param {number} n - Max character count
     * @returns {string} Truncated text with ellipsis
     */
    const truncate = (str, n) => {
        return str?.length > n ? str.substr(0, n - 1) + '...' : str;
    };

    return (
        <header
            className="banner"
            style={{
                backgroundSize: 'cover',
                backgroundImage: `url("${movie?.image}")`,
                backgroundPosition: 'center center',
            }}
        >
            <div className="banner__contents">
                {/* Movie Title */}
                <h1 className="banner__title">
                    {movie?.title || movie?.name || movie?.original_name}
                </h1>

                {/* Action Buttons */}
                <div className="banner__buttons">
                    <button className="banner__button">Play</button>
                    <button className="banner__button">My List</button>
                </div>

                {/* Movie Description */}
                <h1 className="banner__description">
                    {truncate(movie?.overview, 150)}
                </h1>
            </div>

            {/* Fade effect for the bottom of the banner */}
            <div className="banner--fadeBottom" />
        </header>
    );
};

export default Hero;
