// RegistrationPage.js

import React, { useState } from 'react';
import AuthenticationService from '../../services/AuthenticationService';
import '../../styles/Pages.css';

import logoImage from '../../img/logo.png';

const RegistrationPage = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState(null);

  const handleRegistration = async (e) => {
    e.preventDefault();
    setError(null);

    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    try {
      await AuthenticationService.register(username, password);
      // Redirect to login page after successful registration
      // You might want to navigate the user to a different route or show a confirmation message
      alert('Registration successful. Please login.');
    } catch (error) {
      setError('Registration failed. Please try again.');
    }
  };

  return (
    <div className="login-container">
      <div className="logo-container">
        <img src={logoImage} alt="Logo" className="logo" />
      </div>
      <div className="form-container">
        <h2>Registration</h2>
        <form onSubmit={handleRegistration} className="login-form">
          <div className="form-group">
            <label htmlFor="username">Username:</label>
            <input
              type="text"
              id="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="password">Password:</label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <div>
          <label htmlFor="confirmPassword">Confirm Password:</label>
          <input
            type="password"
            id="confirmPassword"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
          />
        </div>
        <br/>
          {error && <div className="error-message">{error}</div>}
          <button type="submit" className="login-button">Register</button>
        </form>
      </div>
    </div>
  );
};

export default RegistrationPage;
