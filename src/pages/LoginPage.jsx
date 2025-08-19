import React, { useState, useContext } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../auth/AuthContext';
import './LoginPage.css';

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();
  const [error, setError] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('https://localhost:7221/api/Auth/login', {
        email,
        password
      });

      const { token, user } = response.data;
      login({ ...user, token });
      localStorage.setItem("token", token);

      navigate('/dashboard');
    } catch (err) {
      setError('Invalid email or password');
      console.error(err);
    }
  };

  return (
    <div className="login-page">
      <div className="login-container">
        <h2 className="login-title">Welcome to AeroFly</h2>
        {error && <p style={{ color: 'red' }}>{error}</p>}

        <form onSubmit={handleLogin}>
          <input
            type="email"
            placeholder="Email"
            value={email}
            required
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            required
            onChange={(e) => setPassword(e.target.value)}
          />

          <button type="submit">Login</button>

          <p style={{ marginTop: '10px' }}>
            Don't have an account? <Link to="/register">Sign Up</Link>
          </p>

          <p>
            <Link to="/forgot-password">Forgot Password?</Link>
          </p>

          {/* New Admin Login Link */}
          <p style={{ marginTop: '10px' }}>
            <Link to="/admin-login" style={{ color: 'darkred', fontWeight: 'bold' }}>
              Admin Login
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;
