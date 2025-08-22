import React, { useContext } from 'react';
import { mycontext } from './Mycontext';
import { Link, useNavigate } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSearch } from '@fortawesome/free-solid-svg-icons'; // Search icon
import './header.css';

export function Header({ searchQuery, handleSearch, handleChange, categories, cartCount }) {
    const { loginStatus, setLoginStatus ,setLike,setAdd,newProduct} = useContext(mycontext);
    const nav = useNavigate();

    function handleLogout() {
        setLoginStatus(false);
        nav('/login');
        setLike([]);  


    }

    function handleCategoryChange(event) {
        const selectedCategory = event.target.value;
        if (selectedCategory) {
            // Navigate to the selected category
            nav(`/category/${selectedCategory}`);
        }
    }

    return (
        <div className="i-index">
            {/* Logo */}
            <div className="i-logo" id="ilogo">
                <h2>Giftophia<i className="fa-solid fa-gift"></i></h2>
            </div>

            {/* Search input with Search icon */}
            <div className="input-boxs">
                <input
                    type="text"
                    placeholder="Search..."
                    value={searchQuery}
                    onChange={handleSearch}
                    aria-label="Search items"
                />
                <FontAwesomeIcon icon={faSearch} className="search-icon" />
            </div>

            {/* Category select dropdown */}
            <select
                className="select-option"
                onChange={handleCategoryChange} // Update here
                aria-label="Select category"
            >
                <option value="">Select category</option>
                {categories.map((cat, index) => (
                    <option key={index} value={cat}>{cat}</option>
                ))}
            </select>

            {/* Links (Login/Logout, Wishlist, Cart, Admin) */}
            <div className="i-links">
                {loginStatus ? (
                    <Link to="/" onClick={handleLogout} aria-label="Logout">
                        <h5><i className="fa-solid fa-right-from-bracket"></i></h5>
                    </Link>
                ) : (
                    <Link to="/login" aria-label="Login">
                        <h5><i className="fa-solid fa-user"></i></h5>
                    </Link>
                )}

                <Link to="/wishlist" aria-label="Wishlist">
                    <h5><i className="fa-solid fa-heart"></i></h5>
                </Link>

                <Link to="/addtocart" aria-label="Shopping Cart">
                    <h5><i className="fa-solid fa-cart-shopping"></i>
                        {cartCount > 0 && <span>{cartCount}</span>}
                    </h5>
                </Link>

                <Link to="/admin/adminlogin" aria-label="Admin Login">
                    <h5><i className="fa-solid fa-user-lock"></i></h5>
                </Link>
            </div>
        </div>
    );
}
