import React from 'react';

const WaterTracker = ({ water, onAddGlass, user }) => {
  return (
    <div style={{
      border: '1px solid #ddd',
      padding: '15px',
      borderRadius: '10px',
      width: '200px',
      textAlign: 'center',
      boxShadow: '0 2px 6px rgba(0,0,0,0.1)'
    }}>
      <h3>💧 Water Tracker</h3>
      <p>{user.name}, you have drunk:</p>
      <h2>{water} glasses</h2>
      <button
        onClick={onAddGlass}
        style={{
          background: 'blue',
          color: 'white',
          border: 'none',
          padding: '8px 12px',
          borderRadius: '5px',
          cursor: 'pointer'
        }}
      >
        +1 Glass
      </button>
    </div>
  );
};

export default WaterTracker;
