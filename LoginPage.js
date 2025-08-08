import React from 'react';
import './styles.css';

const LoginPage = () => (
  <div className="page-container">
    <h2 className="page-title">Login</h2>
    <input type="email" placeholder="Email" className="input-field" />
    <input type="password" placeholder="Password" className="input-field" />
    <button className="primary-btn">Login</button>
  </div>
);

export default LoginPage;
