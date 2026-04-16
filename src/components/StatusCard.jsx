import React from 'react';
import styled from 'styled-components';

const StyledCard = styled.div`
  background-color: ${(props) => {
    if (props.type === 'success') return '#d4edda';
    if (props.type === 'error') return '#f8d7da';
    return '#e2e3e5';
  }};
  color: ${(props) => {
    if (props.type === 'success') return '#155724';
    if (props.type === 'error') return '#721c24';
    return '#383d41';
  }};
  padding: 20px;
  border-radius: 8px;
  border: 1px solid transparent;
  width: 100%;
  margin-top: 10px;
  text-align: center;
  font-weight: 500;
  transition: all 0.3s ease;
  
  &:hover {
    box-shadow: 0 4px 12px rgba(0,0,0,0.1);
  }
`;

const StatusCard = ({ type, children }) => {
  return (
    <div className="card">
      <StyledCard type={type}>
        {children || `Status: ${type.toUpperCase()}`}
      </StyledCard>
    </div>
  );
};

export default StatusCard;
