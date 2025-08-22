import React, { useContext, useEffect, useState } from 'react';
import { mycontext } from './Mycontext';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { Button } from 'react-bootstrap';
import './Indexs.css';

export function CategoryList() {
    const nav = useNavigate();
    const { category } = useParams(); // Get category from URL
    const { product, like, setLike, Add, setAdd, loginStatus } = useContext(mycontext);
    const [cartCount, setCartCount] = useState(0);

    // Filter products by category
    const Items = product.filter(item => item.category === category);

    useEffect(() => {
        setCartCount(Add.length);
    }, [Add]);

    // Handle adding to wishlist
    function handleLike(products) {
        if (!loginStatus) {
            alert('Please login to add items to the wishlist.');
            nav('/login');
            return;
        }
        if (like.includes(products)) {
            alert('Product is already in the wishlist.');
            setLike(like.filter(item => item !== products));
        } else {
            setLike([...like, products]);
        }
    }

    // Handle adding to cart
    function handleAddToCart(products) {
        if (!loginStatus) {
            alert('Please log in to add items to the cart.');
            nav('/login');
            return;
        }
        if (Add.includes(products)) {
            setAdd(Add.filter(item => item !== products));
            setCartCount(cartCount - 1);
        } else {
            setAdd([...Add, products]);
            setCartCount(cartCount + 1);
        }
    }

    return (
        <>
            <div className="category-header">
                <Link to="/" className="back-button">
                    <Button variant="link" className="back-arrow">
                        <i className="fa-solid fa-arrow-left"></i>
                    </Button>
                </Link>
            </div>

            {/* Display message if no products found for the category */}
            {Items.length === 0 ? (
                <p style={{ textAlign: 'center', fontSize: '1.2rem' }}>No products found in this category.</p>
            ) : (
                <div className="product-grid">
                    {Items.map((menu) => (
                        <div className="product-card" key={menu.id}>
                            <div className="card-body">
                                <img src={menu.image} alt={menu.name} className="product-image" />
                                <h5 className="product-name">{menu.name}</h5>
                                <p className="product-category">{menu.category}</p>
                                <p className="product-price">₹{menu.price}</p>
                                <div className="action-buttons">
                                    <button
                                        className={`btn ${like.includes(menu) ? 'liked' : 'unliked'}`}
                                        onClick={() => handleLike(menu)} >
                                        <i className={like.includes(menu) ? 'fa-solid fa-heart' : 'fa-regular fa-heart'}></i>
                                    </button>
                                    <button
                                        className={`btn ${Add.includes(menu) ? 'added-to-cart' : 'add-to-cart'}`}
                                        onClick={() => handleAddToCart(menu)} >
                                        <i className={Add.includes(menu) ? 'fa-solid fa-cart-plus' : 'fa-solid fa-cart-shopping'}></i>
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </>
    );
}
