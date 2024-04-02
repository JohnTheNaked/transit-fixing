// Login.js

import React, { useState } from 'react';
import { useHistory } from 'react-router-dom';
import AuthenticationService from '../../services/AuthenticationService';

const Login = () => {
  // const [username, setUsername] = useState('');
  // const [password, setPassword] = useState('');
  // const [error, setError] = useState(null);

  // const history = useHistory();

  // const handleLogin = async (e) => {
  //   e.preventDefault();
  //   setError(null);

  //   try {
  //     // Call the authentication service to handle login
  //     await AuthenticationService.login(username, password);
  //     // Redirect to a protected route after successful login
  //     history.push('/dashboard');
  //   } catch (error) {
  //     setError('Invalid credentials. Please try again.');
  //   }
  // };

  // return (
  //   <div>
  //     <h2>Login</h2>
  //     <form onSubmit={handleLogin}>
  //       <div>
  //         <label htmlFor="username">Username:</label>
  //         <input
  //           type="text"
  //           id="username"
  //           value={username}
  //           onChange={(e) => setUsername(e.target.value)}
  //           required
  //         />
  //       </div>
  //       <div>
  //         <label htmlFor="password">Password:</label>
  //         <input
  //           type="password"
  //           id="password"
  //           value={password}
  //           onChange={(e) => setPassword(e.target.value)}
  //           required
  //         />
  //       </div>
  //       {error && <div style={{ color: 'red' }}>{error}</div>}
  //       <button type="submit">Login</button>
  //     </form>
  //   </div>
  // );
};

export default Login;
