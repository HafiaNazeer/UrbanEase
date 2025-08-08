import React from 'react';
import './styles.css';

const ServicesPage = () => {
  const services = [
    {
      name: 'Plumber',
      image: '/images/plumbing.jpg'
    },
    {
      name: 'Electrician',
      image: '/images/Electrician.jpg'
    },
    {
      name: 'Beautician',
      image: '/images/beautician.jpg',
    },
    {
      name: 'AC Repair',
      image: '/images/Ac repair.jpg',
    },
    {
      name: 'Cleaning',
      image: '/images/cleaning.jpg',
    },
  ];

  return (
    <div className="page-container">
      <h2 className="page-title">What are you looking for</h2>
      <ul className="services-grid">
        {services.map((service, index) => (
          <li key={index} className="service-card">
            <img
              src={service.image}
              alt={service.name}
              className="service-image"
            />
            <p>{service.name}</p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ServicesPage;
