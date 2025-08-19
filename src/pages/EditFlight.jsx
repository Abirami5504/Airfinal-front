import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axiosInstance from "../axiosInstance";

const EditFlight = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [flight, setFlight] = useState({
    flightName: "",
    flightNumber: "",
    origin: "",
    destination: "",
    departureTime: "",
    arrivalTime: "",
    totalSeats: "",
    price: "",
    baggageCheckInKg: ""
  });

  // Fetch flight by ID
  useEffect(() => {
    const fetchFlight = async () => {
      try {
        const res = await axiosInstance.get(`/Flight/${id}`);
        const currentFlight = res.data;

        if (currentFlight) {
          setFlight({
            flightName: currentFlight.flightName ?? "",
            flightNumber: currentFlight.flightNumber ?? "",
            origin: currentFlight.origin ?? "",
            destination: currentFlight.destination ?? "",
            departureTime: currentFlight.departureTime?.slice(0, 16) ?? "",
            arrivalTime: currentFlight.arrivalTime?.slice(0, 16) ?? "",
            totalSeats: currentFlight.totalSeats ?? "",
            price: currentFlight.fare ?? "",
            baggageCheckInKg: currentFlight.baggageCheckInKg ?? ""
          });
        } else {
          alert("Flight not found");
          navigate("/admin/my-flights");
        }
      } catch (err) {
        console.error("Error fetching flight:", err);
        alert("Failed to fetch flight details.");
      }
    };
    fetchFlight();
  }, [id, navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFlight((prev) => ({ ...prev, [name]: value }));
  };

  // Update flight
  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        id: parseInt(id),
        flightName: flight.flightName,
        flightNumber: flight.flightNumber,
        origin: flight.origin,
        destination: flight.destination,
        departureTime: flight.departureTime,
        arrivalTime: flight.arrivalTime,
        totalSeats: parseInt(flight.totalSeats),
        fare: parseFloat(flight.price),
        baggageCheckInKg: parseInt(flight.baggageCheckInKg)
      };

      await axiosInstance.put(`/Flight/${id}`, payload);
      alert("Flight updated successfully!");
      navigate("/admin/my-flights");
    } catch (err) {
      console.error("Error updating flight:", err.response || err);
      alert("Failed to update flight. Check console for details.");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Edit Flight</h2>
      <form
        onSubmit={handleUpdate}
        style={{ display: "flex", flexDirection: "column", maxWidth: "400px" }}
      >
        <input
          type="text"
          name="flightName"
          placeholder="Flight Name"
          value={flight.flightName ?? ""}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="flightNumber"
          placeholder="Flight Number"
          value={flight.flightNumber ?? ""}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="origin"
          placeholder="Origin"
          value={flight.origin ?? ""}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="destination"
          placeholder="Destination"
          value={flight.destination ?? ""}
          onChange={handleChange}
          required
        />

        <label>Departure Time:</label>
        <input
          type="datetime-local"
          name="departureTime"
          value={flight.departureTime ?? ""}
          onChange={handleChange}
          required
        />

        <label>Arrival Time:</label>
        <input
          type="datetime-local"
          name="arrivalTime"
          value={flight.arrivalTime ?? ""}
          onChange={handleChange}
          required
        />

        <input
          type="number"
          name="totalSeats"
          placeholder="Total Seats"
          value={flight.totalSeats ?? ""}
          onChange={handleChange}
          required
        />
        <input
          type="number"
          name="price"
          placeholder="Price"
          value={flight.price ?? ""}
          onChange={handleChange}
          step="0.01"
          required
        />
        <input
          type="number"
          name="baggageCheckInKg"
          placeholder="Baggage Check-In (Kg)"
          value={flight.baggageCheckInKg ?? ""}
          onChange={handleChange}
          step="0.01"
          required
        />

        <button type="submit" style={{ marginTop: "10px" }}>
          Update Flight
        </button>
      </form>
    </div>
  );
};

export default EditFlight;
