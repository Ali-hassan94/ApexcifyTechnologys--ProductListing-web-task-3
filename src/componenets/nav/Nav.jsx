import React, { useState } from "react";
import { FaShopify } from "react-icons/fa";
import { IoSearchSharp } from "react-icons/io5";
import { FaCartFlatbed } from "react-icons/fa6";
import { FaBars, FaTimes } from "react-icons/fa"; // menu icons
import { Link } from "react-router-dom";
import "./Nav.css";

// import from './pages/Cart/Cart'

function Nav() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="nav">
      {/* 🔝 Top nav */}
      <div className="top-nav">
        <div className="logo">
          <FaShopify />
          <span>A Shop</span>
        </div>

        <form action="" className="search-box">
          <input type="text" placeholder="Type search here..." />
          <button type="submit">
            <IoSearchSharp />
          </button>
        </form>

        <div className="cart-box">
          <FaCartFlatbed />
          <span>0</span>
        </div>

        {/* 📱 Hamburger menu button */}
        <div className="menu-icon" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <FaTimes /> : <FaBars />}
        </div>
      </div>

      {/* 🔻 Bottom nav */}
      <div className={`bottom-nav ${menuOpen ? "open" : ""}`}>
        <ul>
          <li>
            <Link to="/" onClick={() => setMenuOpen(false)}>
              Home
            </Link>
          </li>
          <li>
            <Link to="/ProductListing" onClick={() => setMenuOpen(false)}>
              ProductListing
            </Link>
          </li>
          <li>
            <Link to="/shop" onClick={() => setMenuOpen(false)}>
              Shop
            </Link>
          </li>
          <li>
            <Link to="/cart" onClick={() => setMenuOpen(false)}>
              Cart
            </Link>
          </li>
          <li>
            <Link to="/Contact" onClick={() => setMenuOpen(false)}>
              Contact
            </Link>
          </li>
        </ul>
      </div>
    </div>
  );
}

export default Nav;
