// src/components/FlightSearchForm.jsx
import React, { useState } from 'react';

const FlightSearchForm = ({ onSearch }) => {
  const [origin, setOrigin] = useState('');
  const [destination, setDestination] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(origin, destination);
  };

  return (
    <form onSubmit={handleSubmit} className="p-4 shadow rounded bg-white max-w-md mx-auto mt-4">
      <h2 className="text-xl font-semibold mb-4">Search Flights</h2>
      <input type="text" value={origin} onChange={(e) => setOrigin(e.target.value)} placeholder="Origin" className="border p-2 w-full mb-2" required />
      <input type="text" value={destination} onChange={(e) => setDestination(e.target.value)} placeholder="Destination" className="border p-2 w-full mb-2" required />
      <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 w-full">
        Search
      </button>
    </form>
  );
};

export default FlightSearchForm;
