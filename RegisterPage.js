import React from 'react';
import './styles.css';

const RegisterPage = () => (
  <div className="page-container">
    <h2 className="page-title">Register</h2>
    <input type="text" placeholder="Full Name" className="input-field" />
    <input type="email" placeholder="Email" className="input-field" />
    <input type="password" placeholder="Password" className="input-field" />
    <button className="primary-btn">Sign Up</button>
  </div>
);

export default RegisterPage;
