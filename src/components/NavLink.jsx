import React from 'react';
import styled from 'styled-components';

const StyledLink = styled.a`
  color: #007bff;
  text-decoration: none;
  font-weight: 600;
  transition: color 0.3s ease;
  cursor: pointer;

  &:hover {
    color: #ff4d4d; /* Turns red on hover */
  }

  @media (max-width: 600px) {
    display: none; /* Hides on mobile screens */
  }
`;

const NavLink = () => {
  return (
    <div className="card">
      <h2>Exercise 4: Responsive Styled Link</h2>
      <div style={{ padding: '1rem', border: '1px dashed #ccc', borderRadius: '8px' }}>
        <p>Try hovering the link below </p>
        <StyledLink>www.isu.in (Hides &lt; 600px)</StyledLink>
      </div>
      <p style={{ fontSize: '0.8rem', marginTop: '1rem', color: '#888' }}>
        ----
      </p>
    </div>
  );
};

export default NavLink;
