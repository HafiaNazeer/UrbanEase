import React from 'react';
import { Link } from 'react-router-dom';

function Navbar() {
  const linkStyle = {
    padding: '8px 16px',
    border: '1px solid #ccc',
    borderRadius: '10px',
    textDecoration: 'none',
    color: '#333',
    backgroundColor: '#f9f9f9',
    fontWeight: '500',
    transition: '1s',
  };

  const hoverStyle = {
    backgroundColor: '#e0e0e0',
    cursor: 'pointer'
  };

  return (
    <nav style={{ padding: '10px', borderBottom: '1px solid #ccc', marginBottom: '20px' }}>
      <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
        {['Home', 'Services', 'Book', 'Login', 'Register', 'Admin'].map((label) => {
          const path = label === 'Home' ? '/' : `/${label.toLowerCase()}`;
          return (
            <Link
              key={label}
              to={path}
              style={linkStyle}
              onMouseOver={e => Object.assign(e.target.style, hoverStyle)}
              onMouseOut={e => Object.assign(e.target.style, linkStyle)}
            >
              {label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

export default Navbar;
