// src/components/FlightResults.jsx
import React from 'react';
import { useNavigate } from 'react-router-dom';

const FlightResults = ({ flights }) => {
  const navigate = useNavigate();

  const handleSelect = (flight) => {
    navigate(`/select-seats/${flight.id}`);
  };

  return (
    <div className="grid gap-4 p-4">
      {flights.map((flight) => (
        <div key={flight.id} className="border p-4 rounded shadow">
          <h3 className="text-lg font-bold">{flight.flightName} ({flight.flightNumber})</h3>
          <p>{flight.origin} → {flight.destination}</p>
          <p>Departure: {new Date(flight.departureTime).toLocaleString()}</p>
          <p>Fare: ₹{flight.fare}</p>
          <button onClick={() => handleSelect(flight)} className="mt-2 bg-green-600 text-white px-3 py-1 rounded">
            Select Flight
          </button>
        </div>
      ))}
    </div>
  );
};

export default FlightResults;
