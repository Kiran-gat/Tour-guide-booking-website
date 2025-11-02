import React, { useState } from 'react';
import "./Signin.css";
import { useNavigate } from 'react-router-dom';

export default function Signin({ setUsername }) {  // Receiving setUsername as a prop
  const [localUsername, setLocalUsername] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleSignIn = (event) => {
    event.preventDefault();
    if (localUsername === '' || password === '') {
      alert('Please fill in both fields');
    } else {
      // Store username in localStorage
      localStorage.setItem("username", localUsername);
      // Update the App's username state
      setUsername(localUsername);
      // Navigate to the home page
      navigate('/home');
    }
  };

  return (
    <div id="signin" className="sign-bg d-flex justify-content-center align-items-center vh-100">
      <div className="bg-light p-3 rounded shadow-lg" style={{width: '400px'}}>
        <h2 className="mb-4 text-center">Sign In</h2>
        <form id="signinForm" onSubmit={handleSignIn} method="POST">
          <div className="mb-3">
            <label htmlFor="username" className="form-label">Username:</label>
            <input
              type="text"
              id="username"
              name="username"
              className="form-control"
              value={localUsername}
              onChange={(e) => setLocalUsername(e.target.value)}
              required
            />
          </div>
          <div className="mb-3">
            <label htmlFor="password" className="form-label">Password:</label>
            <input
              type="password"
              id="password"
              name="password"
              className="form-control"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <button type="submit" className="btn btn-primary w-100">Sign In</button>
        </form>
        <p className="mt-3 text-center">Don't have an account? <a href="/signup">Sign Up</a></p>
      </div>
    </div>
  );
}
