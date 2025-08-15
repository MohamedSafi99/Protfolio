import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 20px' }}>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '20px' }}>
          © 2024 Mohamed Safi. Built with passion using  React.
        </p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', flexWrap: 'wrap' }}>
          <a 
            href="https://www.linkedin.com/in/mohamed-safi-265528188/" 
            target="_blank" 
            rel="noopener noreferrer"
            style={{ color: 'var(--text-secondary)', textDecoration: 'none', transition: 'color 0.3s ease' }}
            onMouseOver={(e) => e.target.style.color = '#667eea'}
            onMouseOut={(e) => e.target.style.color = 'var(--text-secondary)'}
          >
            LinkedIn
          </a>
          <a 
            href="https://github.com/MohamedSafi99" 
            target="_blank" 
            rel="noopener noreferrer"
            style={{ color: 'var(--text-secondary)', textDecoration: 'none', transition: 'color 0.3s ease' }}
            onMouseOver={(e) => e.target.style.color = '#667eea'}
            onMouseOut={(e) => e.target.style.color = 'var(--text-secondary)'}
          >
            GitHub
          </a>
          <a 
            href="mailto:mohamed.safi3099@gmail.com" 
            style={{ color: 'var(--text-secondary)', textDecoration: 'none', transition: 'color 0.3s ease' }}
            onMouseOver={(e) => e.target.style.color = '#667eea'}
            onMouseOut={(e) => e.target.style.color = 'var(--text-secondary)'}
          >
            Email
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;