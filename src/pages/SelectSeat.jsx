import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import './SelectSeat.css';
import { Container, Paper } from '@mui/material';
import Navbar from '../components/Navbar';

const SelectSeat = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { flight } = location.state || {};

  const [seats, setSeats] = useState([]);
  const [selectedSeats, setSelectedSeats] = useState([]);

  // Fetch seats initially and whenever location.key changes (user navigates back)
  useEffect(() => {
    if (flight?.id) {
      fetch(`https://localhost:7221/api/Seat/flight/${flight.id}`)
        .then((res) => res.json())
        .then((data) => {
          const seatArray = data?.$values || data || [];
          setSeats(seatArray);
          setSelectedSeats([]); // clear previous selection
        })
        .catch((err) => console.error('Error fetching seats:', err));
    }
  }, [location.key, flight]);

  const handleSeatClick = (seat) => {
    if (seat.isBooked) return;

    const already = selectedSeats.some((s) => s.id === seat.id);
    setSelectedSeats((prev) =>
      already ? prev.filter((s) => s.id !== seat.id) : [...prev, seat]
    );
  };

  const handleNext = () => {
    if (!selectedSeats.length) {
      alert('Please select at least one seat before continuing.');
      return;
    }
    navigate('/confirm-booking', {
      state: { flight, selectedSeats },
    });
  };

  const handleBack = () => navigate('/dashboard');

  return (
    <>
    <Navbar />
    
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Paper sx={{ p: 3 }}>
        <div className="seat-page">
          <h2>Select Your Seats</h2>
          <div className="seat-grid">
            {seats.map((seat) => (
              <div
                key={seat.id}
                className={`seat ${seat.isBooked ? 'booked' : ''} ${
                  selectedSeats.some((s) => s.id === seat.id) ? 'selected' : ''
                }`}
                onClick={() => handleSeatClick(seat)}
              >
                {seat.seatNumber}
              </div>
            ))}
          </div>
          <div className="seat-buttons">
            <button
              onClick={handleBack}
              className="btn btn-secondary"
              style={{ marginRight: '10px' }}
            >
              Back
            </button>
            <button onClick={handleNext} className="btn btn-primary">
              Next
            </button>
          </div>
        </div>
      </Paper>
    </Container>
  </>
  );
};

export default SelectSeat;
