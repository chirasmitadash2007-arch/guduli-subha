import React, { useEffect, useState } from 'react';
import '../styles/MovieRow.css';

/**
 * MovieRow Component
 * Displays a horizontal scrollable list of movies for a specific category (row).
 * @param {string} title - The title of the category
 * @param {Array} movies - List of movie objects to display
 * @param {boolean} isLargeRow - Whether to display larger styling for this row (e.g., Netflix Originals)
 */
const MovieRow = ({ title, movies = [], isLargeRow = false }) => {
    return (
        <div className="row">
            {/* Category Title */}
            <h2>{title}</h2>

            {/* Movie Containers */}
            <div className="row__posters">
                {movies.map((movie) => (
                    <img
                        key={movie.id}
                        className={`row__poster ${isLargeRow && 'row__posterLarge'}`}
                        src={movie.image}
                        alt={movie.title}
                        title={movie.title} /* Tooltip on hover */
                    />
                ))}
            </div>
        </div>
    );
};

export default MovieRow;
