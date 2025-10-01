import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { auth } from "../firebase";
import { signOut } from "firebase/auth";

const Navbar = ({ search, setSearch, user }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = async () => {
    await signOut(auth);
    navigate("/");
  };

  const handleNavClick = (e, id) => {
    e.preventDefault();
    const section = document.querySelector(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
      setMenuOpen(false);
    }
  };

  return (
    <nav className="navbar">
      <div className="nav-container">
        {/* Logo */}
        <div className="logo" onClick={() => navigate("/")}>
          🍲 RecipeHub
        </div>

        {/* Desktop Menu */}
        <ul className={`nav-links ${menuOpen ? "open" : ""}`}>
          <li><a href="#hero" onClick={(e) => handleNavClick(e, "#hero")}>Home</a></li>
          <li><a href="#recipes" onClick={(e) => handleNavClick(e, "#recipes")}>Recipes</a></li>
          <li><a href="#testimonials" onClick={(e) => handleNavClick(e, "#testimonials")}>Reviews</a></li>
          <li><a href="#faq" onClick={(e) => handleNavClick(e, "#faq")}>FAQ</a></li>
        </ul>

        {/* Search */}
        <div className="search-box">
          <input
            type="text"
            placeholder="Search recipes..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* Auth Buttons */}
        <div className="auth-buttons">
          {user ? (
            <div className="user-info">
              <span className="user-email">Hi, {user.email.split("@")[0]}</span>
              <button className="logout-btn" onClick={handleLogout}>
                Logout
              </button>
            </div>
          ) : (
            <div className="auth-links">
              <button className="login-btn" onClick={() => navigate("/login")}>Login</button>
              <button className="signup-btn" onClick={() => navigate("/signup")}>Sign Up</button>
            </div>
          )}
        </div>

        {/* Mobile Menu Icon */}
        <div
          className={`menu-toggle ${menuOpen ? "active" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span></span><span></span><span></span>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
