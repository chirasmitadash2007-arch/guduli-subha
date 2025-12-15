import React from 'react';
import '../styles/Footer.css';

/**
 * Footer Component
 * Displays footer links and social media icons typical of Netflix.
 */
const Footer = () => {
    return (
        <div className="footer">
            <div className="footer__links">
                <div className="footer__column">
                    <a href="#">Audio and Subtitles</a>
                    <a href="#">Media Center</a>
                    <a href="#">Privacy</a>
                    <a href="#">Contact Us</a>
                </div>
                <div className="footer__column">
                    <a href="#">Audio Description</a>
                    <a href="#">Investor Relations</a>
                    <a href="#">Legal Notices</a>
                </div>
                <div className="footer__column">
                    <a href="#">Help Center</a>
                    <a href="#">Jobs</a>
                    <a href="#">Cookie Preferences</a>
                </div>
                <div className="footer__column">
                    <a href="#">Gift Cards</a>
                    <a href="#">Terms of Use</a>
                    <a href="#">Corporate Information</a>
                </div>
            </div>
            <button className="footer__serviceCode">Service Code</button>
            <div className="footer__copyright">
                © 1997-2024 Netflix, Inc.
            </div>
        </div>
    );
};

export default Footer;
