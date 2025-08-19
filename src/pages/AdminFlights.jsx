import React, { useState, useEffect } from "react";
import axiosInstance from "../axiosInstance";
import { useNavigate } from "react-router-dom";
import AdminNavbar from "../components/AdminNavbar";

const AdminFlights = () => {
  const [flights, setFlights] = useState([]);
  const navigate = useNavigate();

  const fetchFlights = async () => {
    try {
      const res = await axiosInstance.get("/Flight", {
        headers: { Authorization: `Bearer ${localStorage.getItem("adminToken")}` }
      });
      // EF Core sometimes returns $values
      const data = res.data.$values || res.data;
      setFlights(data);
      console.log("Fetched flights:", data);
    } catch (err) {
      console.error("Error fetching flights:", err);
      alert("Failed to fetch flights. Check console for details.");
    }
  };

  useEffect(() => {
    const token = localStorage.getItem("adminToken");
    if (!token) {
      navigate("/admin-login");
    } else {
      fetchFlights();
    }
  }, [navigate]);

  const editFlight = (flightId) => {
    navigate(`/admin/edit-flight/${flightId}`);
  };

  return (
    <>
    <AdminNavbar />
    <div style={{ padding: "20px" }}>
      <h2>All Flights</h2>

      {/* Home Button */}
      <button
        onClick={() => navigate("/admin/dashboard")}
        style={{
          marginBottom: "20px",
          padding: "10px 20px",
          backgroundColor: "#4CAF50",
          color: "#fff",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer",
          fontSize: "16px",
          transition: "background-color 0.3s"
        }}
        onMouseOver={(e) => e.currentTarget.style.backgroundColor = "#45a049"}
        onMouseOut={(e) => e.currentTarget.style.backgroundColor = "#4CAF50"}
      >
        Home
      </button>

      {flights.length === 0 ? (
        <p>No flights available</p>
      ) : (
        <table border="1" cellPadding="5" style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Number</th>
              <th>Origin</th>
              <th>Destination</th>
              <th>Departure</th>
              <th>Arrival</th>
              <th>Seats</th>
              <th>Fare</th>
              <th>Baggage</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {flights.map((f) => (
              <tr key={f.id}>
                <td>{f.id}</td>
                <td>{f.flightName}</td>
                <td>{f.flightNumber}</td>
                <td>{f.origin}</td>
                <td>{f.destination}</td>
                <td>{new Date(f.departureTime).toLocaleString()}</td>
                <td>{new Date(f.arrivalTime).toLocaleString()}</td>
                <td>{f.totalSeats}</td>
                <td>{f.fare}</td>
                <td>{f.baggageCheckInKg}</td>
                <td>
                  <button onClick={() => editFlight(f.id)}>Edit</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  </>
  );
};

export default AdminFlights;
