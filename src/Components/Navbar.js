import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function Navbar({ setUsername }) {
  // Receive setUsername as a prop
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("username");  // Remove username from localStorage
    setUsername(null);  // Reset username in state
    navigate("/signin");  // Navigate to Sign In page
  };

  const username = localStorage.getItem("username");  // Retrieve username from localStorage

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-light bg-secondary">
      <div className="container-fluid">
        <div>
          <img 
            src="https://c8.alamy.com/comp/2BKGBAX/well-drilling-truck-logo-2BKGBAX.jpg" 
            className="nav-img rounded-circle" 
            style={{ height: "60px", width: "60px" }} 
            alt="Logo"
          />
        </div>
        <button 
          className="navbar-toggler" 
          type="button" 
          data-bs-toggle="collapse" 
          data-bs-target="#navbarNav" 
          aria-controls="navbarNav" 
          aria-expanded="false" 
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse d-flex justify-content-end" id="navbarNav">
          <ul className="navbar-nav">
            {username ? (
              <>
                <li className="nav-item">
                  <Link className="nav-link px-4 fw-bold" to="/home">HOME</Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link px-4 fw-bold" to="/about">ABOUT US</Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link px-4 fw-bold" to="/topspots">ADD SERVICE</Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link px-4 fw-bold" to="/tourguide">SERVICE PROVIDER</Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link px-4 fw-bold" to="/payment">PAYMENT</Link>
                </li>
                <li className="nav-item">
                  <div className="nav-link px-4 fw-bold" onClick={handleLogout}>LOGOUT</div>
                </li>
              </>
            ) : (
              <li className="nav-item">
                <Link className="nav-link px-4 fw-bold" to="/signin">SIGN IN</Link>
              </li>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
}
