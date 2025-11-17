import React from "react";
import { Link } from "react-router-dom";  // Исправлено!
import "./navbar.css";  // Импорт CSS

const Navbar = () => {
  return (
    <header>
      <div className="navbar">
        <div>
          <h1>Logo</h1>
        </div>
        <Link to="/profile">
          <img
            src="https://cdn-icons-png.flaticon.com/512/8847/8847419.png"
            alt="Profile"
            className="profile-img"
          />
        </Link>
      </div>
    </header>
  );
};

export default Navbar;
