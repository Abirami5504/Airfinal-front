import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

const PassengerDetails = () => {
  const { flightId, seatNumber } = useParams();
  const navigate = useNavigate();
  const [flight, setFlight] = useState(null);
  const [passengerName, setPassengerName] = useState('');
  const [age, setAge] = useState('');

  useEffect(() => {
    const fetchFlight = async () => {
      try {
        const res = await axios.get(`https://localhost:7221/api/Flight/${flightId}`);
        setFlight(res.data);
      } catch (error) {
        console.error("Error fetching flight", error);
      }
    };

    fetchFlight();
  }, [flightId]);

  const handleSubmit = (e) => {
    e.preventDefault();

    const passengerData = {
      name: passengerName,
      age: age,
      seatNumber: seatNumber,
      flightId: flightId,
    };

    localStorage.setItem('passengerData', JSON.stringify(passengerData));
    localStorage.setItem("selectedFlight", JSON.stringify(flight));


    navigate('/print-ticket');
  };

  const handleBack = () => {
    navigate(`/confirm-booking/${flightId}/${seatNumber}`);
  };

  return (
    <div style={{ padding: '30px' }}>
      <h2>Passenger Details</h2>

      {flight ? (
        <>
          <div style={{ marginBottom: '20px' }}>
            <p><strong>Flight:</strong> {flight.flightName}</p>
            <p><strong>From:</strong> {flight.origin} → <strong>To:</strong> {flight.destination}</p>
            <p><strong>Departure:</strong> {new Date(flight.departureTime).toLocaleString()}</p>
            <p><strong>Arrival:</strong> {new Date(flight.arrivalTime).toLocaleString()}</p>
            <p><strong>Seat Number:</strong> {seatNumber}</p>
          </div>

          <form onSubmit={handleSubmit}>
            <input
              type="text"
              placeholder="Passenger Name"
              value={passengerName}
              onChange={(e) => setPassengerName(e.target.value)}
              required
              style={{ marginRight: '10px', padding: '5px' }}
            />
            <input
              type="number"
              placeholder="Age"
              value={age}
              onChange={(e) => setAge(e.target.value)}
              required
              style={{ marginRight: '10px', padding: '5px' }}
            />
            <br /><br />
            <button type="button" onClick={handleBack} style={{ marginRight: '10px' }}>🔙 Back</button>
            <button type="submit">Print Ticket 🧾</button>
          </form>
        </>
      ) : (
        <p>Loading flight info...</p>
      )}
    </div>
  );
};

export default PassengerDetails;
