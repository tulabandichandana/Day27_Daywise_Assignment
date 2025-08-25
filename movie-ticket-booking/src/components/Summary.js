import React from 'react';

const Summary = ({ selectedSeats, pricePerSeat, confirmed, onConfirm }) => {
  const totalCost = selectedSeats.length * pricePerSeat;

  return (
    <div style={{ marginTop: '20px', borderTop: '1px solid #ddd', paddingTop: '15px' }}>
      <h3>Booking Summary</h3>

      {selectedSeats.length === 0 ? (
        <p>No seats selected</p>
      ) : (
        <>
          <p>🎟️ Seats: {selectedSeats.join(', ')}</p>
          <p>Tickets: {selectedSeats.length}</p>
          <p>Total: ₹{totalCost}</p>
          {!confirmed ? (
            <button
              onClick={onConfirm}
              style={{
                background: 'blue',
                color: 'white',
                padding: '10px 15px',
                border: 'none',
                borderRadius: '5px',
                cursor: 'pointer'
              }}
            >
              Confirm Booking
            </button>
          ) : (
            <h3 style={{ color: 'green' }}>✅ Booking Confirmed!</h3>
          )}
        </>
      )}
    </div>
  );
};

export default Summary;
