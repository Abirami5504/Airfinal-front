import React, { useContext, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { AuthContext } from '../auth/AuthContext';
import Navbar from '../components/Navbar';

const ConfirmBookingPage = () => {
  const { userInfo } = useContext(AuthContext);
  const location = useLocation();
  const navigate = useNavigate();
  const bookingDetails = location.state;
  const [passengerList, setPassengerList] = useState([{ name: '', age: '' }]);
  const [confirmedBooking, setConfirmedBooking] = useState(null);

  const handlePassengerChange = (idx, field, val) => {
    const updated = [...passengerList];
    updated[idx][field] = val;
    setPassengerList(updated);
  };

  const addPassenger = () =>
    setPassengerList((p) => [...p, { name: '', age: '' }]);

  const handleConfirmBooking = async () => {
    if (!bookingDetails || !userInfo?.id) {
      alert('Missing booking data or user info.');
      return;
    }

    const payload = {
      userId: userInfo.id,
      flightId: bookingDetails.flight.id,
      seatIds: bookingDetails.selectedSeats.map((s) => s.id),
      totalAmount: 4500,
    };

    try {
      const res = await fetch('https://localhost:7221/api/Booking', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!res.ok) return alert('Booking failed.');

      const created = await res.json();
      const bookingWithFlight = await fetch(
        `https://localhost:7221/api/Booking/${created.id}`
      ).then((r) => r.json());

      setConfirmedBooking(bookingWithFlight);
      alert('Booking Confirmed!');
      // Navigate to print-ticket page with booking data
      navigate('/ticket', { state: { booking: bookingWithFlight, passengerList} });
    } catch (err) {
      console.error('Booking error:', err);
      alert('Error during booking.');
    }
  };

  if (!bookingDetails?.flight)
    return (
      <div style={{ padding: 20, color: 'red', textAlign: 'center' }}>
        Error: missing booking info
      </div>
    );

  return (
    <>
    <Navbar />
    
    <div
      className="confirm-page"
      style={{
        minHeight: '100vh',
        padding: '40px 20px',
        background:
          'linear-gradient(135deg, #667eea 0%, #764ba2 50%, #6b8dd6 100%)',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      }}
    >
      <div
        style={{
          maxWidth: 600,
          width: '100%',
          background: 'rgba(255, 255, 255, 0.95)',
          borderRadius: 16,
          padding: 30,
          boxShadow:
            '0 8px 24px rgba(0, 0, 0, 0.15), 0 0 15px rgba(118, 75, 162, 0.3)',
          color: '#222',
        }}
      >
        <h2
          style={{
            textAlign: 'center',
            marginBottom: 30,
            fontWeight: 700,
            color: '#5a2a83',
            letterSpacing: 1.2,
          }}
        >
          Confirm Your Booking
        </h2>

        {!confirmedBooking ? (
          <>
            <div
              className="booking-summary"
              style={{
                background: '#f8f8f8',
                padding: '20px 25px',
                borderRadius: 12,
                marginBottom: 30,
                boxShadow: '0 3px 8px rgba(0,0,0,0.05)',
                color: '#444',
                fontSize: 16,
                lineHeight: 1.5,
              }}
            >
              <p>
                <strong>From:</strong> {bookingDetails.flight.origin}
              </p>
              <p>
                <strong>To:</strong> {bookingDetails.flight.destination}
              </p>
              <p>
                <strong>Selected Seats:</strong>{' '}
                {bookingDetails.selectedSeats.map((s) => s.seatNumber).join(', ')}
              </p>
              <p>
                <strong>Total Amount:</strong>{' '}
                <span style={{ color: '#5a2a83', fontWeight: '700' }}>₹4500</span>
              </p>
            </div>

            <div
              className="passenger-section"
              style={{
                marginBottom: 30,
              }}
            >
              <h4
                style={{
                  marginBottom: 20,
                  fontWeight: 600,
                  color: '#5a2a83',
                  borderBottom: '2px solid #764ba2',
                  paddingBottom: 6,
                }}
              >
                Passenger Details
              </h4>

              {passengerList.map((p, idx) => (
                <div
                  key={idx}
                  className="passenger-form"
                  style={{
                    display: 'flex',
                    gap: 15,
                    marginBottom: 15,
                  }}
                >
                  <input
                    type="text"
                    placeholder="Name"
                    value={p.name}
                    onChange={(e) =>
                      handlePassengerChange(idx, 'name', e.target.value)
                    }
                    style={{
                      flex: 1,
                      padding: '12px 15px',
                      borderRadius: 8,
                      border: '1.8px solid #764ba2',
                      fontSize: 15,
                      fontWeight: 500,
                      color: '#333',
                      outlineColor: '#5a2a83',
                      transition: 'border-color 0.3s ease',
                    }}
                    onFocus={(e) => (e.target.style.borderColor = '#5a2a83')}
                    onBlur={(e) => (e.target.style.borderColor = '#764ba2')}
                  />
                  <input
                    type="number"
                    placeholder="Age"
                    value={p.age}
                    onChange={(e) =>
                      handlePassengerChange(idx, 'age', e.target.value)
                    }
                    style={{
                      width: 100,
                      padding: '12px 15px',
                      borderRadius: 8,
                      border: '1.8px solid #764ba2',
                      fontSize: 15,
                      fontWeight: 500,
                      color: '#333',
                      outlineColor: '#5a2a83',
                      transition: 'border-color 0.3s ease',
                    }}
                    onFocus={(e) => (e.target.style.borderColor = '#5a2a83')}
                    onBlur={(e) => (e.target.style.borderColor = '#764ba2')}
                  />
                </div>
              ))}
              <button
                onClick={addPassenger}
                style={{
                  backgroundColor: '#764ba2',
                  border: 'none',
                  borderRadius: 8,
                  padding: '10px 25px',
                  cursor: 'pointer',
                  fontWeight: '600',
                  color: 'white',
                  fontSize: 15,
                  boxShadow: '0 4px 8px rgba(118,75,162,0.4)',
                  transition: 'background-color 0.3s ease',
                }}
                onMouseEnter={(e) => (e.target.style.backgroundColor = '#5a2a83')}
                onMouseLeave={(e) => (e.target.style.backgroundColor = '#764ba2')}
              >
                Add Passenger
              </button>
            </div>

            <button
              className="btn btn-success"
              onClick={handleConfirmBooking}
              style={{
                width: '100%',
                padding: '14px 0',
                backgroundColor: '#5a2a83',
                color: 'white',
                fontWeight: 700,
                fontSize: 18,
                borderRadius: 14,
                border: 'none',
                cursor: 'pointer',
                boxShadow: '0 6px 15px rgba(90, 42, 131, 0.7)',
                transition: 'background-color 0.3s ease, box-shadow 0.3s ease',
              }}
              onMouseEnter={(e) => {
                e.target.style.backgroundColor = '#442f63';
                e.target.style.boxShadow = '0 8px 20px rgba(68,47,99,0.9)';
              }}
              onMouseLeave={(e) => {
                e.target.style.backgroundColor = '#5a2a83';
                e.target.style.boxShadow = '0 6px 15px rgba(90, 42, 131, 0.7)';
              }}
            >
              Confirm Booking
            </button>
          </>
        ) : (
          <div
            style={{
              marginTop: '20px',
              textAlign: 'center',
              color: '#2e7d32',
              fontWeight: 600,
            }}
          >
            <h3>✅ Booking Confirmed!</h3>
            <p>
              <strong>Booking ID:</strong> {confirmedBooking.id}
            </p>
            <button
              className="btn btn-warning"
              onClick={() => navigate('/dashboard')}
              style={{
                backgroundColor: '#ffc107',
                border: 'none',
                padding: '12px 25px',
                borderRadius: 12,
                cursor: 'pointer',
                fontWeight: 600,
                marginTop: 15,
                fontSize: 16,
                boxShadow: '0 4px 10px rgba(255,193,7,0.6)',
                transition: 'background-color 0.3s ease',
              }}
              onMouseEnter={(e) => (e.target.style.backgroundColor = '#e0a800')}
              onMouseLeave={(e) => (e.target.style.backgroundColor = '#ffc107')}
            >
              Back to Dashboard
            </button>
          </div>
        )}
      </div>
    </div>
  </>
  );
};

export default ConfirmBookingPage;
