// src/views/Security/LoginPage.js

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import auth from '../../utils/auth';
import '../../styles/Report.css';

import logoImage2 from '../../img/tns.png';

// Import CSS files
import '../../vendor/bootstrap/css/bootstrap.min.css';
import '../../vendor/bootstrap-icons/bootstrap-icons.css';
import '../../vendor/boxicons/css/boxicons.min.css';
import '../../vendor/quill/quill.snow.css';
import '../../vendor/quill/quill.bubble.css';
import '../../vendor/remixicon/remixicon.css';
import '../../vendor/simple-datatables/style.css';

const LoginPage = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError(null);

    console.log('Login button clicked'); // Debug log
    console.log('Username:', username); // Debug log
    console.log('Password:', password); // Debug log

    try {
      // Call the sign-in API
      const signInResponse = await axios.post('https://tns-security-api-uat.thenakedscientists.co.za/api/Authentication/sign-in', {
        username,
        password,
      });

      console.log('Sign-in response:', signInResponse.data); // Debug log

      if (!signInResponse.data.isSuccessful || signInResponse.data.data.length === 0) {
        setError('Login failed: Invalid username or password.');
        return;
      }

      const { userId } = signInResponse.data.data[0];

      // Call the get-user-claims API
      const userClaimsResponse = await axios.post('https://tns-security-api-uat.thenakedscientists.co.za/api/Security/get-user-claims', {
        userId,
      });

      console.log('User claims response:', userClaimsResponse.data); // Debug log

      if (!userClaimsResponse.data.isSuccessful || userClaimsResponse.data.data.length === 0) {
        setError('Access denied: Unable to retrieve user claims.');
        return;
      }

      const userClaims = userClaimsResponse.data.data;

      // Check if the user has the required claim
      const hasAccess = userClaims.some(claim => claim.Role === 'MerchantTeller');

      if (hasAccess) {
        auth.setPassword(password); // Save password in auth (adjust as needed)
        console.log('Access granted, navigating to dashboard'); // Debug log
        navigate('/dashboard'); // Redirect to dashboard
      } else {
        console.error('Access denied'); // Debug log
        setError('Access denied: You do not have the required permissions.');
      }
    } catch (error) {
      console.error('Login failed:', error); // Debug log
      setError('Login failed: An unexpected error occurred.');
    }
  };

  return (
    <div className="container">
      <div className="row justify-content-center">
        <div className="col-lg-4 col-md-6 d-flex flex-column align-items-center justify-content-center">
          <div className="d-flex justify-content-center py-4">
            <a href="index.html" className="logo d-flex align-items-center w-auto">
              <img src={logoImage2} alt="tns" style={{ width: '60px', height: '120px' }} />
            </a>
          </div>
          <div className="card mb-3">
            <div className="card-body">
              <div className="pt-4 pb-2">
                <h5 className="card-title text-center pb-0 fs-4">Login to Your Account</h5>
                <p className="text-center small">Enter your username & password to login</p>
              </div>
              <form onSubmit={handleLogin} className="row g-3">
                <div className="col-12">
                  <label htmlFor="yourUsername" className="form-label">Username</label>
                  <div className="input-group has-validation">
                    <span className="input-group-text" id="inputGroupPrepend">@</span>
                    <input
                      type="text"
                      name="username"
                      className="form-control"
                      id="yourUsername"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      required
                    />
                    <div className="invalid-feedback">Please enter your username.</div>
                  </div>
                </div>
                <div className="col-12">
                  <label htmlFor="yourPassword" className="form-label">Password</label>
                  <input
                    type="password"
                    name="password"
                    className="form-control"
                    id="yourPassword"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                  <div className="invalid-feedback">Please enter your password!</div>
                </div>
      
                <div className="col-12">
                  <button type="submit" className="btn btn-primary w-100">Login</button>
                </div>
                <div className="col-12">
                  <p className="small mb-0">Don't have an account? <a href="RegistrationPage">Create an account</a></p>
                </div>
              </form>
              {error && <div className="alert alert-danger mt-3">{error}</div>}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
