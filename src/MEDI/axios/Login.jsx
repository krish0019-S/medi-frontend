import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router';
import './Login.css';
import { server_url } from '../../url/url';

function Login() {
  const [credentials, setCredentials] = useState({
    uid: '',
    pwd: '',
  });
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  function handleInputChange(e) {
    const { name, value } = e.target;
    setCredentials({ ...credentials, [name]: value });
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors({ ...errors, [name]: '' });
    }
  }

  async function handleLogin(e) {
    e.preventDefault();
    setIsLoading(true);
    setErrors({});

    try {
      const url = server_url + "/login";
      const response = await axios.post(url, credentials, {
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' }
      });
      
      if (response.data.status === true) {
        alert(response.data.token);
        if (response.data.user === "donor") {
          navigate("/donordash"); 
        }
        if (response.data.user === "needy") {
          navigate("/needydash");
        }
        localStorage.setItem('token', response.data.token);
      } else {
        alert("Login Failed: " + response.data.msg);
      }
    } catch (error) {
      console.error("Login error:", error);
      alert("Something went wrong!");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-header">
          <img
            alt="Logo"
            src="/medi-logo.png"
            className="login-logo"
          />
          <h2 className="login-title">Login to Your Account</h2>
        </div>

        <form onSubmit={handleLogin} className="login-form">
          <div className="form-group">
            <label className="form-label">Email Address</label>
            <input
              type="email"
              name="uid"
              value={credentials.uid}
              onChange={handleInputChange}
              required
              className={`form-input ${errors.uid ? 'error' : ''}`}
              placeholder="you@example.com"
            />
            {errors.uid && <span className="error-message">{errors.uid}</span>}
          </div>

          <div className="form-group">
            <label className="form-label">Password</label>
            <input
              type="password"
              name="pwd"
              value={credentials.pwd}
              onChange={handleInputChange}
              required
              className={`form-input ${errors.pwd ? 'error' : ''}`}
              placeholder="••••••••"
            />
            {errors.pwd && <span className="error-message">{errors.pwd}</span>}
          </div>

          <button
            type="submit"
            className="login-button"
            disabled={isLoading}
          >
            {isLoading ? 'Logging in...' : 'Log In'}
          </button>
        </form>

        <div className="login-footer">
          Don't have an account?{' '}
          <a href="/signup" className="signup-link">
            Sign up here
          </a>
        </div>
      </div>
    </div>
  );
}

export default Login;
