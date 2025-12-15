import React, { useState, useEffect } from 'react';
import '../styles/Header.css';

/**
 * Header Component
 * Displays the main navigation bar with logo, links, and user profile.
 * Implements a sticky effect that changes background color on scroll.
 */
const Header = () => {
    const [isScrolled, setIsScrolled] = useState(false);

    // Effect to handle scroll event for sticky header transparency
    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 100) {
                setIsScrolled(true);
            } else {
                setIsScrolled(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);

    return (
        <div className={`header ${isScrolled ? 'header--black' : ''}`}>
            <div className="header__contents">
                {/* Netflix Logo */}
                <img
                    className="header__logo"
                    src="https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg"
                    alt="Netflix Logo"
                />

                {/* Navigation Menu */}
                <nav className="header__nav">
                    <a href="#">Home</a>
                    <a href="#">TV Shows</a>
                    <a href="#">Movies</a>
                    <a href="#">New & Popular</a>
                    <a href="#">My List</a>
                </nav>

                {/* Secondary Navigation (Search, Profile) */}
                <div className="header__secondary">
                    {/* Search Icon Placeholder (SVG) */}
                    <div className="header__icon">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="white" xmlns="http://www.w3.org/2000/svg">
                            <path d="M11 2C6.02944 2 2 6.02944 2 11C2 15.9706 6.02944 20 11 20C13.125 20 15.078 19.2635 16.6177 18.0319L20.2929 21.7071C20.6834 22.0976 21.3166 22.0976 21.7071 21.7071C22.0976 21.3166 22.0976 20.6834 21.7071 20.2929L18.0319 16.6177C19.2635 15.078 20 13.125 20 11C20 6.02944 15.9706 2 11 2ZM4 11C4 7.13401 7.13401 4 11 4C14.866 4 18 7.13401 18 11C18 14.866 14.866 18 11 18C7.13401 18 4 14.866 4 11Z" fill="white" />
                        </svg>
                    </div>

                    {/* User Profile Avatar */}
                    <img
                        className="header__avatar"
                        src="https://upload.wikimedia.org/wikipedia/commons/0/0b/Netflix-avatar.png"
                        alt="User Avatar"
                    />
                </div>
            </div>
        </div>
    );
};

export default Header;
