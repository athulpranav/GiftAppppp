import React, { useContext } from 'react';
import { mycontext } from './Mycontext';
import { useNavigate, Link } from 'react-router-dom';
import { Button } from 'react-bootstrap';
import { Header } from './Header';
import './addtocart.css';

export function Addtocart({ searchQuery, handleSearch, handleChange, categories }) {
    const { Add, setAdd, setLoginStatus } = useContext(mycontext);
    const nav = useNavigate();

    function handleLogout() {
        setLoginStatus(false);
        setAdd([]);
        nav('/login');
    }

    function handleRemove(product) {
        setAdd(prevAdd => prevAdd.filter(item => item !== product));
    }

    function confirmRemove(product) {
        if (window.confirm("Are you sure you want to remove this item?")) {
            handleRemove(product);
        }
    }

    function addQty(id) {
        setAdd(prevAdd =>
            prevAdd.map(item =>
                item.id === id ? { ...item, qty: (item.qty || 1) + 1 } : item
            )
        );
    }

    function removeQty(id) {
        setAdd(prevAdd =>
            prevAdd.map(item =>
                item.id === id && item.qty > 1 ? { ...item, qty: item.qty - 1 } : item
            )
        );
    }

    const calculateTotal = () => {
        return Add.reduce((total, item) => total + item.price * (item.qty || 1), 0);
    };

    const amount = calculateTotal();

    const handleNavigate = () => {
        nav("/payment", { state: amount });
    };

    return (
        <>
            <Header
                searchQuery={searchQuery}
                handleSearch={handleSearch}
                handleChange={handleChange}
                categories={categories}
                cartCount={Add.length}
            />
            <br />
            <Link to="/" style={{ marginLeft: "1rem" }}>
                <Button variant="dark"><i className="fa-solid fa-arrow-left"></i></Button>
            </Link>
            <Button onClick={handleLogout} variant="danger" style={{ marginLeft: "1rem" }}>Logout</Button>

            <div className="cart-card-container">
                {Add.length > 0 ? (
                    <div className="cart-card">
                        {Add.map(menu => (
                            <div className="product-card" key={menu.id}>
                                {/* Wrap the whole product card inside Link */}
                                <Link to={`/P/${menu.id}`} style={{ textDecoration: 'none' }}>
                                    <img src={menu.image} alt="product" />
                                    <div className="card-body">
                                        <h5 className="card-title">{menu.name}</h5>
                                        <p className="card-text">{menu.category}</p>
                                        <p className="card-text">₹{menu.price * (menu.qty || 1)}</p>
                                        <div className="qty-controls">
                                            <Button onClick={() => removeQty(menu.id)}>-</Button>
                                            <span>{menu.qty || 1}</span>
                                            <Button onClick={() => addQty(menu.id)}>+</Button>
                                        </div>
                                        <Button variant="outline-danger" onClick={() => confirmRemove(menu)}>
                                            Remove
                                        </Button>
                                    </div>
                                </Link>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="empty-cart-message">Your Cart is Empty</div>
                )}
            </div>

            {Add.length > 0 && (
                <div className="payment-box">
                    <h4>Total Amount: ₹{amount}</h4>
                    <Button onClick={handleNavigate}>
                        <i className="fa-solid fa-bag-shopping"></i> CheckOut
                    </Button>
                </div>
            )}
        </>
    );
}
