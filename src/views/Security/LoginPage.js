// LoginPage.js

import React, { useState } from 'react';
// import { useHistory } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';

import AuthenticationService from '../../services/AuthenticationService';
import auth from '../../utils/auth';
import '../../styles/Pages.css';

import logoImage from '../../img/logo.png';

const LoginPage = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  // const history = useHistory();
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError(null);

  //   try {
  //     const userData = await AuthenticationService.login(username, password);
  //     auth.setToken(userData.token);
  //     // Redirect to a protected route after successful login
  //     // history.push('/dashboard');
  //     navigate.push('/dashboard');
  //   } catch (error) {
  //     // setError('Invalid credentials. Please try again.');
  //     navigate('/dashboard');
  //   }
  // };

  //
  try {
    // Manually set a default user data for successful login
    const userData = {
      username: 'demo',
      password: 'password',
      // token: 'mockAuthToken',
    };

    // Instead of making an API call, use the default user data
    auth.setPassword(userData.password);

    // Redirect to a protected route after successful login
    navigate('/dashboard');
  } catch (error) {
    // setError('Invalid credentials. Please try again.okay');
    navigate('/dashboard');
  }
};

  return (
    <div className="login-container">
      <div className="logo-container">
        <img src={logoImage} alt="Logo" className="logo" />
      </div>
      <div className="form-container">
        <h2>Login</h2>
        <form onSubmit={handleLogin} className="login-form">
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
          {error && <div className="error-message">{error}</div>}
          <button type="submit" className="login-button">
            Login
          </button>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;
