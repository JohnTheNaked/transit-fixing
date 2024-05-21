import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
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


const API_BASE_URL = 'https://tns-security-api-uat.thenakedscientists.co.za/api';

const signIn = async (username, password) => {
  const response = await axios.post(`${API_BASE_URL}/Authentication/sign-in`, { username, password });
  return response.data;
};

const getUserClaims = async (userId) => {
  const response = await axios.post(`${API_BASE_URL}/Security/get-user-claims`, { userId });
  return response.data;
};

const LoginPage = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError(null);

    try {
      const authResponse = await signIn(username, password);

      if (authResponse.isSuccessful && authResponse.data.length > 0) {
        const userId = authResponse.data[0].userId; 
        const claimsResponse = await getUserClaims(userId);

        if (claimsResponse.isSuccessful) {
          // Save the user claims in a locaal storage
          localStorage.setItem('authToken', password);
          // Redirect to the dashboard
          navigate('/dashboard');
        } else {
          setError('Failed to retrieve user claims.');
        }
      } else {
        setError('Invalid username or password.');
      }
    } catch (error) {
      setError('An error occurred during login. Please try again.');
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
              <form onSubmit={handleLogin} className="row g-3 needs-validation" noValidate>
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

                {error && (
                  <div className="col-12">
                    <div className="alert alert-danger" role="alert">
                      {error}
                    </div>
                  </div>
                )}

                <div className="col-12">
                  <button type="submit" className="btn btn-primary w-100">Login</button>
                </div>
                <div className="col-12">
                  <p className="small mb-0">Don't have an account? <a href="RegistrationPage">Create an account</a></p>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
