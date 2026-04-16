import React from 'react';
import Exercise1 from './components/Exercise1';
import StatusCard from './components/StatusCard';
import BrandedLayout from './components/BrandedLayout';
import NavLink from './components/NavLink';
import './index.css';

function App() {
  return (
    <div className="exercise-container">
      <header style={{ marginBottom: '2rem' }}>
        <h1 style={{ color: '#333', fontSize: '2.5rem', fontWeight: '800' }}>
          React  <span style={{ color: 'var(--secondary-blue)' }}>Styling</span>
        </h1>
        <p style={{ color: '#666' }}>Project 3 -- saisourav.</p>
      </header>

      {/* Exercise 1 */}
      <Exercise1 />

      {/* Exercise 2 */}
      <div style={{ width: '100%', maxWidth: '500px', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <h2>exercise 2</h2>
        <h2> Dynamic Styled Components</h2>
        <StatusCard type="success">Operation Completed Successfully!</StatusCard>
        <StatusCard type="error">An Error Occurred. Please Try Again.</StatusCard>
      </div>

      {/* Exercise 3 */}
      <BrandedLayout />

      {/* Exercise 4 */}
      <NavLink />

      <footer style={{ marginTop: '3rem', borderTop: '1px solid #eee', paddingTop: '2rem', width: '100%' }}>
        <p style={{ color: '#999', fontSize: '0.9rem' }}>
          _______________________________
        </p>
      </footer>
    </div>
  );
}

export default App;
