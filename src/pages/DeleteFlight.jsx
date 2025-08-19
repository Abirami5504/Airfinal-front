import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axiosInstance from "../axiosInstance";

const DeleteFlight = () => {
  const [flightId, setFlightId] = useState("");
  const navigate = useNavigate();

  const handleDelete = async () => {
    if (!flightId) {
      alert("Please enter Flight ID");
      return;
    }

    try {
      await axiosInstance.delete(`/Admin/flights/${flightId}`);
      alert(`✈️ Flight ID ${flightId} deleted successfully!`);
      setFlightId("");
      navigate("/admin/my-flights");
    } catch (err) {
      console.error(err);
      alert("❌ Failed to delete flight. Check Flight ID or try again.");
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.heading}>🗑️ Delete Flight</h2>
        <p style={styles.subtext}>
          Enter the Flight ID you want to remove from the system.
        </p>

        <div style={styles.formRow}>
          <input
            type="number"
            value={flightId}
            onChange={(e) => setFlightId(e.target.value)}
            placeholder="Enter Flight ID"
            style={styles.input}
          />

          <button style={styles.button} onClick={handleDelete}>
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: {
    minHeight: "100vh",
    background:
      "linear-gradient(to right, #0f2027, #203a43, #2c5364)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "40px 20px"
  },
  card: {
    backgroundColor: "rgba(255, 255, 255, 0.97)",
    borderRadius: "12px",
    padding: "40px 30px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.2)",
    width: "100%",
    maxWidth: "500px"
  },
  heading: {
    textAlign: "center",
    fontSize: "26px",
    fontWeight: "bold",
    color: "#dc3545",
    marginBottom: "12px"
  },
  subtext: {
    textAlign: "center",
    fontSize: "15px",
    marginBottom: "30px",
    color: "#555"
  },
  formRow: {
    display: "flex",
    gap: "12px",
    flexDirection: "column"
  },
  input: {
    padding: "12px 14px",
    fontSize: "16px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    outline: "none",
    backgroundColor: "#f7f7f7",
    width: "100%"
  },
  button: {
    padding: "12px 14px",
    fontSize: "16px",
    fontWeight: "bold",
    backgroundColor: "#dc3545",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    transition: "background-color 0.3s ease"
  }
};

export default DeleteFlight;
