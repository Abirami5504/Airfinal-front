import React, { useState } from "react";
import axiosInstance from "../axiosInstance";
import { useNavigate } from "react-router-dom";

const AddFlight = () => {
  const navigate = useNavigate();
  const [flight, setFlight] = useState({
    flightName: "",
    flightNumber: "",
    origin: "",
    destination: "",
    departureTime: "",
    arrivalTime: "",
    totalSeats: "",
    fare: "",
    baggageCheckInKg: "",
    ownerId: ""
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFlight((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem("adminToken");
      if (!token) {
        alert("You must be logged in as admin");
        return;
      }

      const payload = {
        flightName: flight.flightName,
        flightNumber: flight.flightNumber,
        origin: flight.origin,
        destination: flight.destination,
        departureTime: flight.departureTime,
        arrivalTime: flight.arrivalTime,
        totalSeats: parseInt(flight.totalSeats),
        fare: parseFloat(flight.fare),
        baggageCheckInKg: parseInt(flight.baggageCheckInKg),
        ownerId: parseInt(flight.ownerId)
      };

      await axiosInstance.post("/Flight", payload, {
        headers: { Authorization: `Bearer ${token}` }
      });

      alert("✅ Flight added successfully!");
      navigate("/admin/my-flights");
    } catch (err) {
      console.error("Error adding flight:", err.response || err);
      alert("❌ Failed to add flight. Check console for details.");
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.heading}>🛫 Add New Flight</h2>
        <form onSubmit={handleSubmit} style={styles.form}>
          <div style={styles.twoCol}>
            <input
              type="text"
              name="flightName"
              placeholder="Flight Name"
              value={flight.flightName}
              onChange={handleChange}
              required
              style={styles.input}
            />
            <input
              type="text"
              name="flightNumber"
              placeholder="Flight Number"
              value={flight.flightNumber}
              onChange={handleChange}
              required
              style={styles.input}
            />
          </div>

          <div style={styles.twoCol}>
            <input
              type="text"
              name="origin"
              placeholder="Origin"
              value={flight.origin}
              onChange={handleChange}
              required
              style={styles.input}
            />
            <input
              type="text"
              name="destination"
              placeholder="Destination"
              value={flight.destination}
              onChange={handleChange}
              required
              style={styles.input}
            />
          </div>

          <div style={styles.twoCol}>
            <input
              type="datetime-local"
              name="departureTime"
              value={flight.departureTime}
              onChange={handleChange}
              required
              style={styles.input}
            />
            <input
              type="datetime-local"
              name="arrivalTime"
              value={flight.arrivalTime}
              onChange={handleChange}
              required
              style={styles.input}
            />
          </div>

          <div style={styles.twoCol}>
            <input
              type="number"
              name="totalSeats"
              placeholder="Total Seats"
              value={flight.totalSeats}
              onChange={handleChange}
              required
              style={styles.input}
            />
            <input
              type="number"
              name="fare"
              placeholder="Fare (₹)"
              value={flight.fare}
              onChange={handleChange}
              step="0.01"
              required
              style={styles.input}
            />
          </div>

          <div style={styles.twoCol}>
            <input
              type="number"
              name="baggageCheckInKg"
              placeholder="Baggage (Kg)"
              value={flight.baggageCheckInKg}
              onChange={handleChange}
              required
              style={styles.input}
            />
            <input
              type="number"
              name="ownerId"
              placeholder="Owner ID"
              value={flight.ownerId}
              onChange={handleChange}
              required
              style={styles.input}
            />
          </div>

          <button type="submit" style={styles.button}>
            ➕ Add Flight
          </button>
        </form>
      </div>
    </div>
  );
};

const styles = {
  container: {
    minHeight: "100vh",
    background:
      "linear-gradient(135deg, #002f4b 0%, #dc4225 100%)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "40px 20px"
  },
  card: {
    backgroundColor: "#ffffff",
    borderRadius: "12px",
    padding: "40px 30px",
    boxShadow: "0 10px 25px rgba(0, 0, 0, 0.15)",
    width: "100%",
    maxWidth: "650px"
  },
  heading: {
    textAlign: "center",
    fontSize: "26px",
    fontWeight: "bold",
    marginBottom: "30px",
    color: "#002f4b"
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "20px"
  },
  input: {
    padding: "12px 14px",
    fontSize: "16px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    outline: "none",
    width: "100%",
    backgroundColor: "#f9f9f9"
  },
  twoCol: {
    display: "flex",
    gap: "16px",
    flexWrap: "wrap"
  },
  button: {
    padding: "14px",
    backgroundColor: "#0078d4",
    color: "#fff",
    fontSize: "16px",
    fontWeight: "600",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    transition: "background-color 0.3s"
  }
};

export default AddFlight;
