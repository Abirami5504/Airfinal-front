import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

import {
  Container,
  Typography,
  Paper,
  Button,
  Grid,
  CircularProgress,
  Box,
} from "@mui/material";

import AirplaneTicketIcon from "@mui/icons-material/AirplaneTicket";
import PrintIcon from "@mui/icons-material/Print";
import DownloadIcon from "@mui/icons-material/Download";
import Divider from "@mui/material/Divider";

import { styled } from '@mui/material/styles';

import jsPDF from "jspdf";

const PrintButtonsWrapper = styled("div")(({ theme }) => ({
  marginTop: theme.spacing(4),
  textAlign: "right",
  display: "flex",
  gap: theme.spacing(2),
  flexWrap: "wrap",
  // Hide buttons when printing
  "@media print": {
    display: "none",
  },
}));

const PrintTicket = () => {
  const [passengerData, setPassengerData] = useState(null);
  const [flightData, setFlightData] = useState(null);
  const [bookingConfirmed, setBookingConfirmed] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    // Load passenger and flight data from localStorage
    const storedPassengerData = JSON.parse(localStorage.getItem("passengerData"));
    const storedFlightData = JSON.parse(localStorage.getItem("selectedFlight"));

    if (storedPassengerData && storedFlightData) {
      setPassengerData(storedPassengerData);
      setFlightData(storedFlightData);
      createBooking(storedPassengerData, storedFlightData);
    }
  }, []);

  const createBooking = async (passenger, flight) => {
    try {
      const userInfo = JSON.parse(localStorage.getItem("userInfo"));
      const userId = userInfo?.id || 1;
      const selectedSeat = JSON.parse(localStorage.getItem("selectedSeat"));

      const bookingPayload = {
        bookingDate: new Date().toISOString(),
        totalAmount: flight.fare,
        status: "Confirmed",
        userId,
        flightId: flight.id,
        seatIds: [selectedSeat.id],
      };

      const response = await axios.post("https://localhost:7221/api/Booking", bookingPayload);
      setBookingConfirmed(true);
      console.log("✅ Booking confirmed:", response.data);
    } catch (error) {
      console.error("❌ Error creating booking:", error);
    }
  };

  // Download ticket as PDF using jsPDF
  const handleDownload = () => {
    if (!passengerData || !flightData) return;

    const doc = new jsPDF();

    doc.setFontSize(18);
    doc.text("Boarding Pass", 14, 20);

    doc.setFontSize(12);
    doc.text(`Passenger: ${passengerData.name}`, 14, 40);
    doc.text(`Age: ${passengerData.age}`, 14, 50);
    doc.text(`Seat: ${passengerData.seatNumber}`, 14, 60);
    doc.text(`Status: Confirmed`, 14, 70);

    doc.text("Flight Details:", 14, 90);
    doc.text(`Flight Number: ${flightData.flightNumber}`, 14, 100);
    doc.text(`Flight Name: ${flightData.flightName}`, 14, 110);
    doc.text(`From: ${flightData.origin}`, 14, 120);
    doc.text(`To: ${flightData.destination}`, 14, 130);
    doc.text(`Departure: ${new Date(flightData.departureTime).toLocaleString()}`, 14, 140);
    doc.text(`Arrival: ${new Date(flightData.arrivalTime).toLocaleString()}`, 14, 150);
    doc.text(`Fare: ₹${flightData.fare}`, 14, 160);

    doc.save("boarding-pass.pdf");
  };

  const handlePrintAndRedirect = () => {
    window.print();
    navigate("/my-bookings");
  };

  // For Print My Bookings button: navigate then print page
  const handlePrintBookings = () => {
    navigate("/my-bookings");
    // Delay to ensure page loads then print
    setTimeout(() => {
      window.print();
    }, 500);
  };

  if (!passengerData || !flightData) {
    return (
      <Container maxWidth="sm" sx={{ mt: 8, textAlign: "center" }}>
        <CircularProgress />
        <Typography variant="h6" mt={2}>
          🎫 Loading ticket details...
        </Typography>
      </Container>
    );
  }

  return (
    <Container maxWidth="md" sx={{ py: 5 }}>
      <Typography variant="h4" fontWeight={700} gutterBottom>
        🎫 Print Your Ticket
      </Typography>

      {bookingConfirmed ? (
        <Paper
          elevation={3}
          sx={{
            p: 4,
            borderRadius: 3,
            borderLeft: "6px solid #1976d2",
            backgroundColor: "#f0f8ff",
            mt: 3,
          }}
        >
          <Grid container spacing={2} alignItems="center">
            <Grid item xs={12} md={8}>
              <Typography variant="h5" fontWeight={600} gutterBottom>
                ✈️ Boarding Pass
              </Typography>

              <Grid container spacing={1}>
                <Grid item xs={6}>
                  <strong>Passenger:</strong> {passengerData.name}
                </Grid>
                <Grid item xs={6}>
                  <strong>Age:</strong> {passengerData.age}
                </Grid>
                <Grid item xs={6}>
                  <strong>Seat:</strong> {passengerData.seatNumber}
                </Grid>
                <Grid item xs={6}>
                  <strong>Status:</strong> Confirmed
                </Grid>

                <Grid item xs={12}>
                  <Divider sx={{ my: 1 }} />
                </Grid>

                <Grid item xs={6}>
                  <strong>Flight:</strong> {flightData.flightNumber}
                </Grid>
                <Grid item xs={6}>
                  <strong>Name:</strong> {flightData.flightName}
                </Grid>
                <Grid item xs={6}>
                  <strong>From:</strong> {flightData.origin}
                </Grid>
                <Grid item xs={6}>
                  <strong>To:</strong> {flightData.destination}
                </Grid>
                <Grid item xs={6}>
                  <strong>Departure:</strong>{" "}
                  {new Date(flightData.departureTime).toLocaleString()}
                </Grid>
                <Grid item xs={6}>
                  <strong>Arrival:</strong>{" "}
                  {new Date(flightData.arrivalTime).toLocaleString()}
                </Grid>
                <Grid item xs={12}>
                  <strong>Fare:</strong> ₹{flightData.fare}
                </Grid>
              </Grid>
            </Grid>

            <Grid item xs={12} md={4}>
              <AirplaneTicketIcon sx={{ fontSize: 100, color: "#1976d2" }} />
            </Grid>
          </Grid>

          <PrintButtonsWrapper>
            <Button
              variant="contained"
              color="primary"
              startIcon={<PrintIcon />}
              onClick={() => window.print()}
            >
              Print Ticket
            </Button>

            <Button
              variant="outlined"
              color="primary"
              startIcon={<DownloadIcon />}
              onClick={handleDownload}
            >
              Download PDF
            </Button>

            <Button variant="outlined" color="secondary" onClick={handlePrintBookings}>
              Print My Bookings
            </Button>
          </PrintButtonsWrapper>
        </Paper>
      ) : (
        <Box sx={{ mt: 5, textAlign: "center" }}>
          <CircularProgress />
          <Typography mt={2}>📦 Booking your ticket, please wait...</Typography>
        </Box>
      )}
    </Container>
  );
};

export default PrintTicket;
