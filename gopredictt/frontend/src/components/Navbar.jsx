import React, { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import {jwtDecode} from "jwt-decode";
import "./Navbar.css";
import logo from "./navbarlogo.png";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";

const Navbar = () => {
  const navigate = useNavigate();
  const [showDropdown, setShowDropdown] = useState(false); // State to manage dropdown visibility

  const token = localStorage.getItem("authToken");
  let username = null;
  let predictionsLeft = 0;

  if (token) {
    try {
      const decoded = jwtDecode(token);
      const isTokenExpired = decoded.exp * 1000 < Date.now(); // Check if token is expired
      if (isTokenExpired) {
        console.log("Token expired");
        localStorage.removeItem("authToken");
        username = null;
        predictionsLeft = 0;
      } else {
        username = decoded.name;
        predictionsLeft = 100 - decoded.predictions;
        console.log(decoded);
      }
    } catch (error) {
      console.error("Invalid token:", error);
      localStorage.removeItem("authToken");
      username = null;
      predictionsLeft=0;
    }
  }

  const handleLogout = () => {
    localStorage.removeItem("authToken");
    navigate("/login");
  };

  const handlePredictionClick = (e) => {
    if (!token || !username) {
      e.preventDefault(); // Prevent navigation
      alert("You need to log in to access the prediction page."); // Notify the user
    }
  };


  return (
    <nav className="navbar navbar-expand-lg sticky-top bg-dark border-bottom border-body" id="navbar">
      <div className="container-fluid">
        <Link className="navbar-brand flex align-items-center" to="/">
          <img src={logo} width="80" alt="Logo" />
          <span className="ms-2">GoPredict</span>
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <NavLink className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")} to="/">
                Home
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink
                className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
                to="/match-form"
                onClick={handlePredictionClick}
              >
                Get Prediction
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")} to="/teams">
                Teams
              </NavLink>
            
            </li>
            <li className="nav-item">
              <a className="nav-link" href="https://www.iplt20.com/stats/2024" target="_blank" rel="noopener noreferrer">
                Stats
              </a>
            </li>
            
            <li className="nav-item">
              <NavLink className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")} to="/points-table">
              Points Table
              </NavLink>
            
            </li>
          </ul>

          {username ? (
            <div
              className="d-flex align-items-center position-relative"
              onMouseEnter={() => setShowDropdown(true)} // Show dropdown on hover
              onMouseLeave={() => setShowDropdown(false)} // Hide dropdown when hover ends
            >
              <img
                src={`https://ui-avatars.com/api/?name=${username || "User"}&background=random`}
                alt="Profile"
                className="rounded-circle"
                width="40"
                height="40"
              />
              <span className="text-light ms-2">{username}</span>

              {showDropdown && (
                <div
                  className="dropdown-menu p-2 position-absolute end-0 mt-2 shadow"
                  style={{
                    display: "block",
                    backgroundColor: "#343a40",
                    borderRadius: "8px",
                    zIndex: 99999,
                    width: "200px",
                    marginLeft: "-50px", // Added margin to move dropdown slightly left
                  }}
                >
                  <ul className="list-unstyled m-0 p-0">
                    <li className="mb-2 text-light">
                      <strong>Predictions Left:</strong> {predictionsLeft}
                    </li>
                    <li>
                      <button
                        className="btn btn-danger btn-sm w-100"
                        onClick={handleLogout}
                        style={{
                          fontWeight: "bold",
                          borderRadius: "6px",
                        }}
                      >
                        Logout
                      </button>
                    </li>
                  </ul>
                </div>
              )}
            </div>
            ) : (
              <button className="btn btn-outline-success ms-3" id="LoginButton" type="button">
                <Link to="/login" id="button">
                  Login
                </Link>
              </button>
            )}

        </div>
      </div>
    </nav>
  );
};

export default Navbar;
