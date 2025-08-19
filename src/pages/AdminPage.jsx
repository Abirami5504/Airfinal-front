import React, { useState, useEffect } from 'react';
import axios from 'axios';

export default function AdminDashboard() {
  const [flights, setFlights] = useState([]);
  const [form, setForm] = useState({ flightName: '', flightNumber: '', departureTime: '', arrivalTime: '', origin: '', destination: '' });
  const token = localStorage.getItem('adminToken');

  const fetchFlights = async () => {
    const res = await axios.get('https://localhost:7221/api/Flight', {
      headers: { Authorization: `Bearer ${token}` }
    });
    setFlights(res.data.$values || []);
  };

  const addFlight = async () => {
    await axios.post('https://localhost:7221/api/Flight', form, {
      headers: { Authorization: `Bearer ${token}` }
    });
    fetchFlights();
  };

  const deleteFlight = async (id) => {
    await axios.delete(`https://localhost:7221/api/Flight/${id}`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    fetchFlights();
  };

  useEffect(() => { fetchFlights(); }, []);

  return (
    <div>
      <h2>Manage Flights</h2>
      <input placeholder="Flight Name" onChange={e => setForm({ ...form, flightName: e.target.value })} />
      <input placeholder="Flight Number" onChange={e => setForm({ ...form, flightNumber: e.target.value })} />
      <input type="datetime-local" onChange={e => setForm({ ...form, departureTime: e.target.value })} />
      <input type="datetime-local" onChange={e => setForm({ ...form, arrivalTime: e.target.value })} />
      <input placeholder="Origin" onChange={e => setForm({ ...form, origin: e.target.value })} />
      <input placeholder="Destination" onChange={e => setForm({ ...form, destination: e.target.value })} />
      <button onClick={addFlight}>Add Flight</button>

      <ul>
        {flights.map(f => (
          <li key={f.flightId}>
            {f.flightName} ({f.flightNumber}) - {f.origin} to {f.destination}
            <button onClick={() => deleteFlight(f.flightId)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
