import React from 'react';

const Header = () => (
  <header style={{ 
    backgroundColor: 'var(--primary-color)', 
    color: 'white', 
    padding: '1rem', 
    borderRadius: '4px 4px 0 0',
    fontWeight: 'bold'
  }}>
    Brand Header
  </header>
);

const Footer = () => (
  <footer style={{ 
    backgroundColor: 'var(--primary-color)', 
    color: 'white', 
    padding: '0.5rem', 
    borderRadius: '0 0 4px 4px',
    fontSize: '0.8rem',
    marginTop: '1rem'
  }}>
    Brand Footer © 2026
  </footer>
);

const BrandedLayout = () => {
  return (
    <div className="card">
      <h2>Exercise 3: CSS Variables</h2>
      <Header />
      <div style={{ padding: '1rem', border: '1px solid #eee', background: '#fafafa' }}>
        Content using Brand Primary Color
      </div>
      <Footer />
    </div>
  );
};

export default BrandedLayout;
