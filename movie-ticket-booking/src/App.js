import React, { useState } from 'react';
import SeatSelector from './components/SeatSelector';
import Summary from './components/Summary';

function App() {
  // State
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [confirmed, setConfirmed] = useState(false);

  // Movie details
  const movie = {
    title: 'Inception',
    timing: '7:00 PM',
    pricePerSeat: 200
  };

  // Handle seat selection toggle
  const toggleSeat = (seat) => {
    setConfirmed(false); // reset confirmation if seats change
    setSelectedSeats((prev) =>
      prev.includes(seat) ? prev.filter((s) => s !== seat) : [...prev, seat]
    );
  };

  // Confirm booking
  const confirmBooking = () => {
    if (selectedSeats.length > 0) {
      setConfirmed(true);
    } else {
      alert('Please select at least one seat!');
    }
  };

  return (
    <div style={{ padding: '20px' }}>
      <h1>🎬 Movie Ticket Booking</h1>
      <h2>{movie.title} — {movie.timing}</h2>
      <SeatSelector selectedSeats={selectedSeats} toggleSeat={toggleSeat} />
      <Summary
        selectedSeats={selectedSeats}
        pricePerSeat={movie.pricePerSeat}
        confirmed={confirmed}
        onConfirm={confirmBooking}
      />
    </div>
  );
}

export default App;
