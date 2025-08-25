import React from 'react';

const CaloriesTracker = ({ calories, onAddCalories, user }) => {
  return (
    <div style={{
      border: '1px solid #ddd',
      padding: '15px',
      borderRadius: '10px',
      width: '200px',
      textAlign: 'center',
      boxShadow: '0 2px 6px rgba(0,0,0,0.1)'
    }}>
      <h3>🔥 Calories Tracker</h3>
      <p>{user.name}, you have burned:</p>
      <h2>{calories} kcal</h2>
      <button
        onClick={onAddCalories}
        style={{
          background: 'red',
          color: 'white',
          border: 'none',
          padding: '8px 12px',
          borderRadius: '5px',
          cursor: 'pointer'
        }}
      >
        +50 Calories
      </button>
    </div>
  );
};

export default CaloriesTracker;
