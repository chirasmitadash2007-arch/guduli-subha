import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import MovieRow from './components/MovieRow';
import Footer from './components/Footer';
import movies from './data/movies';
import './styles/App.css';

/**
 * App Component
 * Main application container that structures the Netflix Clone homepage.
 * Renders the Header, Hero banner, Movie rows for different categories, and Footer.
 */
function App() {
    return (
        <div className="app">
            {/* Navigation */}
            <Header />

            {/* Featured Content */}
            <Hero />

            {/* Movie Categories */}
            <MovieRow title="Netflix Originals" movies={movies.trending} isLargeRow />
            <MovieRow title="Trending Now" movies={movies.trending} />
            <MovieRow title="Top Rated" movies={movies.topRated} />
            <MovieRow title="Action Movies" movies={movies.action} />
            {/* Reuse mock data for other rows as placeholder */}
            <MovieRow title="Comedy Movies" movies={movies.topRated} />
            <MovieRow title="Horror Movies" movies={movies.action} />
            <MovieRow title="Romance Movies" movies={movies.trending} />
            <MovieRow title="Documentaries" movies={movies.topRated} />

            {/* Footer */}
            <Footer />
        </div>
    );
}

export default App;
