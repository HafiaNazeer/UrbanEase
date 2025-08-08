import React from 'react';
import './styles.css';

const AdminDashboard = () => (
  <div className="page-container admin-dashboard">
    <h2 className="page-title">Admin Dashboard</h2>
    <ul>
      <li>📋 Manage Services</li>
      <li>👥 Manage Users & Providers</li>
      <li>📅 View Bookings</li>
    </ul>
  </div>
);

export default AdminDashboard;
