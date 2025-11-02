import React, { useState, useEffect } from 'react';
import { Route, Routes, Navigate } from 'react-router-dom';
import Navbar from './Components/Navbar.js';
import Signin from './Components/Signin.js';
import Home from './Components/Home.js';
import AboutUs from './Components/AboutUs.js';
import TopSpots from './Components/TopSpots.js';
import TourGuide from './Components/TourGuide.js';
import SiteVisit from './Components/SiteVisit.js';
import Payment from './Components/Payment.js';
import FileUploader from './Components/FileUploader.js';

export default function App() {
  const [username, setUsername] = useState(localStorage.getItem('username'));

  useEffect(() => {
    setUsername(localStorage.getItem('username'));
  }, []);

  // Private Route wrapper to protect routes
  const PrivateRoute = ({ children }) => {
    return username ? children : <Navigate to="/signin" />;
  };

  return (
    <>
      {/* Conditionally render Navbar only when username is available (logged in) */}
      {username && <Navbar setUsername={setUsername} />}

      <Routes>
        {/* Public Route */}
        <Route path="/signin" element={<Signin setUsername={setUsername} />} />

        {/* Default route redirects to Signin if not logged in */}
        <Route path="/" element={<Navigate to={username ? "/home" : "/signin"} />} />

        {/* Protected Routes */}
        <Route
          path="/home"
          element={
            <PrivateRoute>
              <Home />
            </PrivateRoute>
          }
        />
        <Route
          path="/about"
          element={
            <PrivateRoute>
              <AboutUs />
            </PrivateRoute>
          }
        />
        <Route
          path="/topspots"
          element={
            <PrivateRoute>
              <TopSpots />
            </PrivateRoute>
          }
        />
        <Route
          path="/book-site-visit"
          element={
            <PrivateRoute>
              <SiteVisit />
            </PrivateRoute>
          }
        />
        <Route
          path="/tourguide"
          element={
            <PrivateRoute>
              <TourGuide />
            </PrivateRoute>
          }
        />
        <Route
          path="/payment"
          element={
            <PrivateRoute>
              <Payment />
            </PrivateRoute>
          }
        />
        {/* Route for FileUploader */}
        <Route
          path="/file-uploader"
          element={
            <PrivateRoute>
              <FileUploader />
            </PrivateRoute>
          }
        />
      </Routes>
    </>
  );
}
