import React, { useContext } from 'react';
import { mycontext } from './Mycontext';
import { Link, useNavigate } from "react-router-dom";
import { Button } from "react-bootstrap";
import './wishlist.css';

export function Wishlists() {
    const { like, setLike, Add, setAdd, loginStatus, setLoginStatus } = useContext(mycontext);
    const nav = useNavigate();

    function handleLogout() {
        setLoginStatus(false);
        setLike([]);  // Clear wishlist on logout
        setAdd([]);   // Clear cart on logout
        nav('/login');
    }

    function handleRemove(product) {
        setLike(prevLike => prevLike.filter(item => item !== product));
    }

    function confirmRemove(product) {
        if (window.confirm(`Are you sure you want to remove "${product.name}" from Wishlist?`)) {
            handleRemove(product);
        }
    }

    return (
        <div className="wishlist-container">
            <h4 className="wishlist-heading">Your Wishlist</h4>
            <Link to="/" className="back-button">
                <Button variant="dark"><i className="fa-solid fa-arrow-left"></i> Back to Home</Button>
            </Link>
            <Button onClick={handleLogout} variant="danger" style={{ marginLeft: "1rem" }}>Logout</Button>
            <div className="wishlist-grid">
                {like.length > 0 ? (
                    like.map((menu) => (
                        <div className="wishlist-card" key={menu.id}>
                            {/* Wrap the entire content inside the Link */}
                            <Link to={`/P/${menu.id}`} style={{ textDecoration: 'none' }}>
                                <img src={menu.image} alt="product" className="wishlist-image" />
                                <div className="wishlist-details">
                                    <h5 className="wishlist-title">{menu.name}</h5>
                                    <p className="wishlist-category">{menu.category}</p>
                                    <p className="wishlist-price">₹{menu.price}</p>
                                    <div className="wishlist-actions">
                                        {/* Prevent the button click from navigating */}
                                        <Button
                                            variant="outline-danger"
                                            onClick={(e) => {
                                                e.stopPropagation(); // Prevent Link click
                                                confirmRemove(menu);
                                            }}
                                        >
                                            <i className="fa-solid fa-xmark"></i> Remove
                                        </Button>
                                    </div>
                                </div>
                            </Link>
                        </div>
                    ))
                ) : (
                    <p className="wishlist-empty-message">Your Wishlist is empty.</p>
                )}
            </div>
        </div>
    );
}
