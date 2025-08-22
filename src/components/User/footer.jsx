import React from 'react';
import './footer.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faGift } from '@fortawesome/free-solid-svg-icons'; // Changed to faGift

export function Footer() {
    return (
        <footer className="footer">
            <div className="footer-content">
                <div className="footer-logo">
                    <p>&copy; 2025 Giftophia All rights reserved <FontAwesomeIcon icon={faGift} /></p> {/* Updated icon */}
                </div>
                <div className="footer-links">
                    <a href="#">About Us</a>
                    <a href="#">Contact Us</a>
                    <a href="#">FAQ</a>
                    <a href="#">Privacy Policy</a>
                    <a href="#">Terms & Conditions</a>
                </div>
                <div className="footer-links">
                    <a href="#">Customer Support</a>
                    <a href="#">Track Orders</a>
                    <a href="#">Shipping & Returns</a>
                    <a href="#">Payment Options</a>
                    <a href="#">Gift Cards</a>
                </div>
            </div>
            {/* <div className="footer-bottom">
                <p>All rights reserved.</p>
            </div> */}
        </footer>
    );
}
