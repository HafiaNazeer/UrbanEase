import React from 'react';
import './styles.css';

const BookingPage = () => (
  <div className="page-container">
    <h2 className="page-title">Book a Service</h2>
    <input type="text" placeholder="Select Service" className="input-field" />
    <input type="text" placeholder="Your Address" className="input-field" />
    <input type="datetime-local" className="input-field" />
    <button className="primary-btn">Book Now</button>
  </div>
);

export default BookingPage;
