import React from "react";
import { Link } from "react-router-dom";
import { FaSearch, FaRegHeart, FaShoppingBag, FaUser } from "react-icons/fa";
import "./Navbar.css";

function Navbar() {
  return (
    <header className="navbar">
      <div className="nav-container">
        {/* Logo */}
        <Link to="/" className="logo">
          <img src="/images/logo.png" alt="Myntra Clone" />
        </Link>

        {/* Categories */}
        <nav className="nav-links">
          <Link to="/listing?category=Men">Men</Link>
          <Link to="/listing?category=Women">Women</Link>
          <Link to="/listing?category=Kids">Kids</Link>
          <Link to="/listing?category=Accessories">Accessories</Link>
          <Link to="/listing?category=Footwear">Footwear</Link>
        </nav>

        {/* Search */}
        <div className="search-bar">
          <FaSearch className="icon" />
          <input type="text" placeholder="Search for products, brands and more" />
        </div>

        {/* Right side icons */}
        <div className="nav-icons">
          <Link to="/profile" className="icon-block">
            <FaUser />
            <span>Profile</span>
          </Link>
          <Link to="/wishlist" className="icon-block">
            <FaRegHeart />
            <span>Wishlist</span>
          </Link>
          <Link to="/cart" className="icon-block">
            <FaShoppingBag />
            <span>Bag</span>
          </Link>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
