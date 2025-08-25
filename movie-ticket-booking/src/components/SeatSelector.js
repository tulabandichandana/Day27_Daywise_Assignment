import React from 'react';

const SeatSelector = ({ selectedSeats, toggleSeat }) => {
  // Example seat numbers
  const seats = ['A1','A2','A3','A4','A5','B1','B2','B3','B4','B5'];

  return (
    <div style={{ margin: '20px 0' }}>
      <h3>Select Your Seats</h3>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 60px)', gap: '10px' }}>
        {seats.map((seat) => (
          <button
            key={seat}
            onClick={() => toggleSeat(seat)}
            style={{
              padding: '10px',
              borderRadius: '5px',
              cursor: 'pointer',
              border: selectedSeats.includes(seat) ? '2px solid green' : '1px solid #ccc',
              background: selectedSeats.includes(seat) ? 'lightgreen' : 'white'
            }}
          >
            {seat}
          </button>
        ))}
      </div>
    </div>
  );
};

export default SeatSelector;
