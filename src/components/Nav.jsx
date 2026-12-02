import React from 'react'
import "../styles/nav.css"
import { Link } from 'react-router-dom';

const Nav = ()=> {
    return (
              <nav className="navbar">

            {/* Logo */}
            <div className="logo">
                <Link to="/">
                    Fashion<span>Hub</span>
                </Link>
            </div>

            {/* Navigation Links */}
            <ul className="nav-links">

                <li>
                    <Link to="/">Home</Link>
                </li>

                <li>
                    <Link to="/Mens">Men</Link>
                </li>

                <li>
                    <Link to="/Womens">Women</Link>
                </li>

                <li>
                    <Link to="/Kids">Kids</Link>
                </li>

            </ul>

            {/* Search Bar */}
            <div className="search-box">
                <input
                    type="text"
                    placeholder="Search for products..."
                />

                <button type="button">
                    🔍
                </button>
            </div>

            {/* User Buttons */}
            <div className="nav-buttons">

                <Link to="/Login" className="login-btn">
                    Login
                </Link>

                <Link to="/Register" className="register-btn">
                    Register
                </Link>

                <Link to="/Cart" className="cart-btn">
                    🛒 Cart
                </Link>

            </div>

        </nav>

    );
}

export default Nav;

