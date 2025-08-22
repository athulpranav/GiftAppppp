import React, { useContext } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { mycontext } from './Mycontext';
import { useState } from 'react';
import { Button } from 'react-bootstrap';
import './itemview.css';

export function ItemView() {
  const { item } = useParams();
  const nav = useNavigate();
  const { product, like, setLike, Add, setAdd, loginStatus } = useContext(mycontext);
  const [cartCount, setCartCount] = useState(0);

  const PItem = product.find(data => data.id === Number(item));

  if (!PItem) return <p>Product not found!</p>;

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
    <div className="wrapper-itm">
      <div className="outer">
        <img id="itemImg" src={PItem.image} alt={PItem.name} />
        <div className="content">
          <h1>{PItem.name}</h1>
          <p>{PItem.category}</p>
          <p>{PItem.description}</p>
          <div className="price">₹ {PItem.price}</div>
          <div className="rating">
            <i className="fa fa-star"></i>
            <i className="fa fa-star"></i>
            <i className="fa fa-star"></i>
            <i className="fa fa-star"></i>
            <i className="fa fa-star-half-alt"></i>
            <span>({PItem.rating} Ratings)</span>
          </div>
          <div className="button-group">
            <button onClick={() => handleAddToCart(PItem)}>
              <i className={Add.includes(PItem) ? "fa fa-cart-plus" : "fa fa-cart-shopping"}></i> 
              {Add.includes(PItem) ? 'Remove from Cart' : 'Add to Cart'}
            </button>
            <button onClick={() => handleLike(PItem)}>
              <i className={like.includes(PItem) ? "fa fa-heart" : "fa fa-heart-o"}></i> 
              {like.includes(PItem) ? 'Remove from Wishlist' : 'Add to Wishlist'}
            </button>
            <Link to="/" style={{ marginTop: "10px" }}>
              <Button variant="dark"><i className="fa fa-arrow-left"></i> Back to Shop</Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
