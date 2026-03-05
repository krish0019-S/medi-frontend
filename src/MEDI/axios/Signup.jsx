import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router';
import './Signup.css';
import { server_url } from '../../url/url';

function Signup() {
  const navigate = useNavigate();
  const [obj, setobj] = useState({
    name: '',
    uid: '',
    pwd: '',
    user: '',
  });
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState({});

  function doNavigates() {
    navigate('/login');
  }

  function DoUpdate(event) {
    const { name, value } = event.target;
    setobj({ ...obj, [name]: value });
    if (errors[name]) {
      setErrors({ ...errors, [name]: '' });
    }
  }

  async function DoSignup(event) {
    event.preventDefault();
    setIsLoading(true);
    setErrors({});
    try {
      let url = server_url + '/signup';
      let resp = await axios.post(url, obj);
      console.log('Signup response:', resp.data);
      if (resp.data?.status === true) {
        alert(resp.data?.msg || 'Signup successful');
        navigate('/login');
      } else {
        alert(resp.data?.msg || 'Signup failed');
      }
    } catch (error) {
      const msg =
        error?.response?.data?.msg ||
        error?.message ||
        'Something went wrong!';
      alert(msg);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="signup-container">
      <div className="signup-card">
        <div className="signup-header">
          <img
            alt="Logo"
            src="/medi-logo.png"
            className="signup-logo"
          />
          <h2 className="signup-title">Create Your Account</h2>
        </div>
        <form onSubmit={DoSignup} className="signup-form">
          <div className="form-group">
            <label className="form-label">Full Name</label>
            <input
              type="text"
              name="name"
              value={obj.name}
              onChange={DoUpdate}
              required
              className={`form-input ${errors.name ? 'error' : ''}`}
              placeholder="Full Name"
            />
            {errors.name && <span className="error-message">{errors.name}</span>}
          </div>
          <div className="form-group">
            <label className="form-label">Email Address</label>
            <input
              type="email"
              name="uid"
              value={obj.uid}
              onChange={DoUpdate}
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
              value={obj.pwd}
              onChange={DoUpdate}
              required
              className={`form-input ${errors.pwd ? 'error' : ''}`}
              placeholder="••••••••"
            />
            {errors.pwd && <span className="error-message">{errors.pwd}</span>}
          </div>
          <div className="form-group">
            <label className="form-label">Select User Type</label>
            <select
              name="user"
              value={obj.user}
              onChange={DoUpdate}
              required
              className={`form-select ${errors.user ? 'error' : ''}`}
            >
              <option value="">Choose User Type</option>
              <option value="donor">Donor</option>
              <option value="needy">Needy</option>
            </select>
            {errors.user && <span className="error-message">{errors.user}</span>}
          </div>
          <button
            type="submit"
            className="signup-button"
            disabled={isLoading}
          >
            {isLoading ? 'Signing up...' : 'Sign Up'}
          </button>
        </form>
        <div className="signup-footer">
          Already have an account?{' '}
          <span className="login-link" onClick={doNavigates}>
            Login here
          </span>
        </div>
      </div>
    </div>
  );
}

export default Signup;
