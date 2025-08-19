import React, { useEffect, useState, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../auth/AuthContext';
import {
  Container,
  Paper,
  Typography,
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  Button,
  Stack,
} from '@mui/material';

const MyBookings = () => {
  const { userInfo } = useContext(AuthContext);
  const [bookings, setBookings] = useState([]);

  const fetchBookings = async () => {
    try {
      const res = await axios.get(
        `https://localhost:7221/api/Booking/user/${userInfo.id}`
      );
      const list = Array.isArray(res.data) ? res.data : res.data?.$values || [];
      setBookings(list);
    } catch (err) {
      console.error('Fetch error:', err);
    }
  };

  useEffect(() => {
    if (userInfo?.id) fetchBookings();
  }, [userInfo]);

  const cancelBooking = async (booking) => {
    if (!window.confirm('Cancel ticket?')) return;
    try {
      await axios.put(`https://localhost:7221/api/Booking/cancel/${booking.id}`);
      if (booking.selectedSeats) {
        await Promise.all(
          booking.selectedSeats.map((s) =>
            axios.put(`https://localhost:7221/api/Seat/${s.id}`, {
              ...s,
              isBooked: false,
            })
          )
        );
      }
      setBookings((prev) =>
        prev.map((b) =>
          b.id === booking.id ? { ...b, status: 'Cancelled' } : b
        )
      );
      alert('Cancelled and seats unblocked.');
    } catch (err) {
      console.error('Cancel error:', err);
      alert('Failed to cancel.');
    }
  };

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Paper sx={{ p: 3 }}>
        <Stack direction="row" justifyContent="space-between" mb={2}>
          <Typography variant="h5" fontWeight={700}>
            My Bookings
          </Typography>
        </Stack>
        {bookings.length === 0 ? (
          <Typography>No bookings found.</Typography>
        ) : (
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>ID</TableCell>
                <TableCell>Flight</TableCell>
                <TableCell>From→To</TableCell>
                <TableCell>Departure</TableCell>
                <TableCell>Status</TableCell>
                <TableCell>Amount</TableCell>
                <TableCell>Action</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {bookings.map((b) => (
                <TableRow key={b.id}>
                  <TableCell>{b.id}</TableCell>
                  <TableCell>{b.flight?.flightNumber}</TableCell>
                  <TableCell>
                    {b.flight?.origin} → {b.flight?.destination}
                  </TableCell>
                  <TableCell>
                    {b.flight?.departureTime
                      ? new Date(b.flight.departureTime).toLocaleString()
                      : 'N/A'}
                  </TableCell>
                  <TableCell>{b.status || 'Booked'}</TableCell>
                  <TableCell>₹{b.totalAmount}</TableCell>
                  <TableCell>
                    {b.status !== 'Cancelled' ? (
                      <Button
                        variant="contained"
                        color="error"
                        onClick={() => cancelBooking(b)}
                      >
                        Cancel
                      </Button>
                    ) : (
                      <Typography color="text.secondary">Cancelled</Typography>
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </Paper>
    </Container>
  );
};

export default MyBookings;
