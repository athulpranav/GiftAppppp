import React, { useState, useEffect, useContext } from 'react';
import { mycontext } from './Mycontext';
import { useNavigate, Link } from 'react-router-dom';
import { Header } from './Header';
import './Indexs.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

export function Indexs() {
  const { product, like, setLike, Add, setAdd, loginStatus,newProduct } = useContext(mycontext);
  const [searchQuery, setSearchQuery] = useState("");
  const [cartCount, setCartCount] = useState(0);
  const nav = useNavigate();

  const [searchData, setSearchData] = useState(product);

  useEffect(() => {
    setSearchData(product);
  }, [product]);

  useEffect(() => {
    setCartCount(Add.length);
  }, [Add]);

  const handleSearch = (e) => {
    const query = e.target.value.toLowerCase();
    setSearchQuery(query);
    
    const filtered = product.filter(item => {
        const itemName = item.name ? item.name.toLowerCase() : '';
        const itemCategory = item.category ? item.category.toLowerCase() : '';
        
        return itemName.includes(query) || itemCategory.includes(query);
    });
    
    setSearchData(filtered);
};


  const handleAddToCart = (product) => {
    if (!loginStatus) {
      alert('Please log in to add items to the cart.');
      nav('/login');
      return;
    }
    if (Add.includes(product)) {
      setAdd(Add.filter(item => item !== product));
    } else {
      setAdd([...Add, product]);
    }
  };

  const handleLike = (product) => {
    if (!loginStatus) {
      alert('Please log in to add items to the wishlist.');
      nav('/login');
      return;
    }
    if (like.includes(product)) {
      setLike(like.filter(item => item !== product));
    } else {
      setLike([...like, product]);
    }
  };

  const categories = [...new Set(product.map(item => item.category))];

  return (
    <>
      <Header searchQuery={searchQuery} handleSearch={handleSearch} cartCount={cartCount} categories={categories} />

      {/* Bootstrap Hero Banner */}
      <div id="template-mo-zay-hero-carousel" className="carousel slide" data-bs-ride="carousel">
        <ol className="carousel-indicators">
          <li data-bs-target="#template-mo-zay-hero-carousel" data-bs-slide-to="0" className="active"></li>
          <li data-bs-target="#template-mo-zay-hero-carousel" data-bs-slide-to="1"></li>
          <li data-bs-target="#template-mo-zay-hero-carousel" data-bs-slide-to="2"></li>
        </ol>
        <div className="carousel-inner">
          <div className="carousel-item active">
            <img src="https://www.infinityfoodsretail.coop/wp-content/uploads/2023/01/gift-card-advert-100.jpg" className="d-block w-100" alt="Banner 1" />
          </div>
          <div className="carousel-item">
            <img src="https://d1csarkz8obe9u.cloudfront.net/posterpreviews/christmas-gift-facebook-advertisement-(1)-design-template-46bfe5d447015b6bb531297479ae1e57_screen.jpg?ts=1701192652" className="d-block w-100" alt="Banner 2" />
          </div>
          <div className="carousel-item">
            <img src="https://www.infinityfoodsretail.coop/wp-content/uploads/2023/01/gift-card-advert-100.jpg" className="d-block w-100" alt="Banner 3" />
          </div>
        </div>
        <a className="carousel-control-prev" href="#template-mo-zay-hero-carousel" role="button" data-bs-slide="prev">
          <span className="carousel-control-prev-icon" aria-hidden="true"></span>
        </a>
        <a className="carousel-control-next" href="#template-mo-zay-hero-carousel" role="button" data-bs-slide="next">
          <span className="carousel-control-next-icon" aria-hidden="true"></span>
        </a>
      </div>

      {/* Category-wise Product Section */}
      {categories.map((category, index) => (
        <div key={index} className="category-section">
          <h3>{category}</h3>
          <div className="cards-container">
            {searchData.filter(item => item.category === category).map(menu => (
              <div key={menu.id} className="card">
                <Link to={`/P/${menu.id}`} style={{ textDecoration: 'none' }}>
                  <img src={menu.image} alt="Product" />
                  <div className="card-body">
                    <h5>{menu.name}</h5>
                    <p className="price">₹ {menu.price}</p>
                  </div>
                </Link>
                <button onClick={() => handleLike(menu)}>
                  <i className={like.includes(menu) ? "fa-solid fa-heart" : "fa-regular fa-heart"}></i>
                </button>
                <button onClick={() => handleAddToCart(menu)}>
                  <i className={Add.includes(menu) ? "fa-solid fa-cart-plus" : "fa-solid fa-cart-shopping"}></i>
                </button>
              </div>
            ))}
          </div>
        </div>
      ))}
    </>
  );
}
