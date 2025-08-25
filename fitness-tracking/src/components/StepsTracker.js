import React from 'react';

const StepsTracker = ({ steps, onAddSteps, user }) => {
  return (
    <div style={{
      border: '1px solid #ddd',
      padding: '15px',
      borderRadius: '10px',
      width: '200px',
      textAlign: 'center',
      boxShadow: '0 2px 6px rgba(0,0,0,0.1)'
    }}>
      <h3>🚶 Steps Tracker</h3>
      <p>{user.name}, you have walked:</p>
      <h2>{steps} steps</h2>
      <button
        onClick={onAddSteps}
        style={{
          background: 'green',
          color: 'white',
          border: 'none',
          padding: '8px 12px',
          borderRadius: '5px',
          cursor: 'pointer'
        }}
      >
        +500 Steps
      </button>
    </div>
  );
};

export default StepsTracker;
