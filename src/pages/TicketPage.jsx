import React from 'react';
import { useLocation } from 'react-router-dom';
import Navbar from '../components/Navbar';

const TicketPage = () => {
  const location = useLocation();
  const booking = location.state?.booking;
  const passengerList = location.state?.passengerList || [];

  if (!booking) {
    return <div>No booking data found.</div>;
  }

  const handlePrint = () => {
    window.print();
  };

  const handleDownload = () => {
    // Prepare ticket text
    const ticketText = `
Passenger(s): ${passengerList.length > 0 ? passengerList.map(p => p.name).join(', ') : 'N/A'}

Flight Details:
Flight Name: ${booking.flight?.flightName || 'N/A'}
From: ${booking.flight?.origin || 'N/A'}
To: ${booking.flight?.destination || 'N/A'}
Departure: ${new Date(booking.flight?.departureTime).toLocaleString()}
Arrival: ${new Date(booking.flight?.arrivalTime).toLocaleString()}

Seats: ${booking.selectedSeats?.map(s => s.seatNumber).join(', ') || 'N/A'}
Total Amount: ₹${booking.totalAmount || 'N/A'}
    `;

    // Create blob and trigger download
    const blob = new Blob([ticketText], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ticket_${booking.id || 'unknown'}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <>
    <Navbar/>
    <div
      style={{
        minHeight: '100vh',
        background: `linear-gradient(135deg, #667eea 0%, #764ba2 50%, #6b8dd6 100%)`,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
        color: '#333',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Background flight icon pattern */}
      <div
        style={{
          position: 'absolute',
          top: '-20%',
          left: '-10%',
          width: '150%',
          height: '150%',
          backgroundImage: `url("data:image/svg+xml,%3csvg width='64' height='64' viewBox='0 0 64 64' fill='none' xmlns='http://www.w3.org/2000/svg'%3e%3cpath d='M32 2L27 24H37L32 2Z' fill='%236b8dd6'/%3e%3cpath d='M32 62L37 40H27L32 62Z' fill='%236b8dd6'/%3e%3cpath d='M2 32L24 27V37L2 32Z' fill='%236b8dd6'/%3e%3cpath d='M62 32L40 37V27L62 32Z' fill='%236b8dd6'/%3e%3c/svg%3e")`,
          backgroundRepeat: 'repeat',
          backgroundSize: 64,
          opacity: 0.07,
          zIndex: 0,
          pointerEvents: 'none',
        }}
      />

      <div
        style={{
          maxWidth: 600,
          width: '100%',
          backgroundColor: 'white',
          borderRadius: 16,
          boxShadow: '0 12px 30px rgba(0,0,0,0.25)',
          padding: 30,
          position: 'relative',
          zIndex: 1,
        }}
      >
        <h2
          style={{
            textAlign: 'center',
            color: '#5a2a83',
            marginBottom: 30,
            fontWeight: '700',
            letterSpacing: 1.2,
          }}
        >
          Your Ticket
        </h2>

        <h3 style={{ borderBottom: '2px solid #764ba2', paddingBottom: 8, marginBottom: 20 }}>
          Flight Details
        </h3>

        <p>
          <strong>Flight Name:</strong> {booking.flight?.flightName || 'Air India'}
        </p>
        <p>
          <strong>From:</strong> {booking.flight?.origin || 'N/A'}
        </p>
        <p>
          <strong>To:</strong> {booking.flight?.destination || 'N/A'}
        </p>
        <p>
          <strong>Departure:</strong>{' '}
          {new Date(booking.flight?.departureTime).toLocaleString()}
        </p>
        <p>
          <strong>Arrival:</strong> {new Date(booking.flight?.arrivalTime).toLocaleString()}
        </p>

        <p>
          <strong>Seats:</strong>{' '}
          {booking.selectedSeats?.map((s) => s.seatNumber).join(', ') || 'N/A'}
        </p>
        <p>
          <strong>Total Amount:</strong> ₹{booking.totalAmount || 'N/A'}
        </p>

        <div
          style={{
            marginTop: 30,
            display: 'flex',
            gap: 20,
            justifyContent: 'center',
            flexWrap: 'wrap',
          }}
        >
          <button
            onClick={handlePrint}
            style={{
              padding: '12px 28px',
              backgroundColor: '#5a2a83',
              color: 'white',
              border: 'none',
              borderRadius: 8,
              cursor: 'pointer',
              fontWeight: 'bold',
              fontSize: 16,
              boxShadow: '0 6px 15px rgba(90, 42, 131, 0.7)',
              transition: 'background-color 0.3s ease',
            }}
            onMouseEnter={(e) => (e.target.style.backgroundColor = '#442f63')}
            onMouseLeave={(e) => (e.target.style.backgroundColor = '#5a2a83')}
          >
            Print Ticket
          </button>

          <button
            onClick={handleDownload}
            style={{
              padding: '12px 28px',
              backgroundColor: '#2a83a8',
              color: 'white',
              border: 'none',
              borderRadius: 8,
              cursor: 'pointer',
              fontWeight: 'bold',
              fontSize: 16,
              boxShadow: '0 6px 15px rgba(42, 131, 168, 0.7)',
              transition: 'background-color 0.3s ease',
            }}
            onMouseEnter={(e) => (e.target.style.backgroundColor = '#1f5f74')}
            onMouseLeave={(e) => (e.target.style.backgroundColor = '#2a83a8')}
          >
            Download Ticket
          </button>
        </div>
      </div>
    </div>
  </>
  );
};

export default TicketPage;
