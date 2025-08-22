import React from 'react';
import { mycontext } from '../User/Mycontext';
import { useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import './admin.css';

export function Admin() {
  const { setLoginStatus } = useContext(mycontext);
  const nav = useNavigate();

  function handleLogout() {
    const confirmLogout = window.confirm("Are you sure you want to logout?");
    if (confirmLogout) {
      setLoginStatus(false);
      nav('/admin/adminlogin');
    }
  }

  return (
    <div className="admin-container">
      <div className="header">
        <div className="logo">
          <h2>Giftophia <i className="fa-solid fa-gift"></i></h2>
        </div>
        <div className="header-links">
          <Link to="/admin/adminlogin" onClick={handleLogout}>
            <i className="fa-solid fa-right-from-bracket"></i> Logout
          </Link>
        </div>
      </div>

      <div className="sidebar">
        <div className="side-links">
          <Link to="/admin/productview"><h6>Manage Gifts</h6></Link>
          <Link to="/admin/customerview"><h6>Customer View</h6></Link>
          <Link to="/admin/bannedcustomer"><h6>Banned Customers</h6></Link>
          <Link to="/"><h6>Home</h6></Link>
        </div>
      </div>

      <div className="main-content">
        <h3>Welcome to Giftophia Admin Dashboard</h3>
        <div className="dashboard-cards">
          <div className="card">
            <h5>Total Gifts</h5>
            <p>120</p>
          </div>
          <div className="card">
            <h5>Total Customers</h5>
            <p>150</p>
          </div>
          <div className="card">
            <h5>Banned Customers</h5>
            <p>5</p>
          </div>
        </div>
      </div>
    </div>
  );
}
