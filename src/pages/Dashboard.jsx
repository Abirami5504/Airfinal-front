import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import {
  Box,
  Button,
  Container,
  Typography,
  TextField,
  Stack,
  Paper,
  GlobalStyles,
} from '@mui/material';
import { AuthContext } from '../auth/AuthContext';
import Navbar from '../components/Navbar';

const AirplaneIcon = ({ size = 24, color = '#1976d2' }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill={color}
    xmlns="http://www.w3.org/2000/svg"
    style={{ display: 'block' }}
  >
    <path d="M2.5 19L21 12L2.5 5L2.5 10L17 12L2.5 14L2.5 19Z" />
  </svg>
);

const Dashboard = () => {
  const [origin, setOrigin] = useState('');
  const [destination, setDestination] = useState('');
  const [date, setDate] = useState('');
  const [flights, setFlights] = useState([]);
  const [searchDone, setSearchDone] = useState(false);

  const navigate = useNavigate();
  const { userInfo, logout } = useContext(AuthContext);

  const normalizeFlightsArray = (data) => {
    if (!data) return [];
    if (Array.isArray(data)) return data;
    if (data.$values && Array.isArray(data.$values)) return data.$values;
    return [];
  };

  const sameDate = (flightDateIso, selectedDate) => {
    if (!flightDateIso || !selectedDate) return false;
    try {
      const f = new Date(flightDateIso);
      const selected = new Date(`${selectedDate}T00:00:00`);
      return (
        f.getFullYear() === selected.getFullYear() &&
        f.getMonth() === selected.getMonth() &&
        f.getDate() === selected.getDate()
      );
    } catch {
      return false;
    }
  };

  const handleSearch = async () => {
    try {
      const resp = await axios.get('https://localhost:7221/api/Flight');
      const allFlights = normalizeFlightsArray(resp.data);

      const filtered = allFlights.filter((f) => {
        const flightOrigin = (f.origin || f.Origin || '').toString().trim().toLowerCase();
        const flightDestination = (f.destination || f.Destination || '').toString().trim().toLowerCase();
        const originMatch = origin.trim() ? flightOrigin === origin.trim().toLowerCase() : true;
        const destMatch = destination.trim() ? flightDestination === destination.trim().toLowerCase() : true;

        const dateMatch = date
          ? sameDate(f.departureTime || f.Departure || f.departure || f.DepartureTime, date)
          : true;

        return originMatch && destMatch && dateMatch;
      });

      const mapped = filtered.map((f) => ({
        id: f.id ?? f.flightId ?? f.FlightId,
        flightName: f.flightName ?? f.flightNumber ?? f.FlightNumber ?? `Flight ${f.flightId ?? f.id ?? ''}`,
        origin: f.origin ?? f.Origin,
        destination: f.destination ?? f.Destination,
        departureTime: f.departureTime ?? f.Departure ?? f.DepartureTime,
        arrivalTime: f.arrivalTime ?? f.Arrival ?? f.ArrivalTime,
      }));

      setFlights(mapped);
      setSearchDone(true);
    } catch (error) {
      console.error('Error fetching flights:', error);
      setFlights([]);
      setSearchDone(true);
    }
  };

  const handleFlightClick = (flight) => {
    navigate(`/select-seat/${flight.id}`, {
      state: { flight: flight, user: userInfo },
    });
  };

  const handleLogout = () => {
    logout?.();
    navigate('/login');
  };

  return (
    <>
      {/* Global animation keyframes for planes */}
      <GlobalStyles
        styles={{
          '@keyframes flyRightFade': {
            '0%': { left: '-10%', opacity: 0, transform: 'rotate(0deg)' },
            '10%': { opacity: 0.3 },
            '50%': { left: '50%', opacity: 1, transform: 'rotate(10deg)' },
            '90%': { opacity: 0.3 },
            '100%': { left: '110%', opacity: 0, transform: 'rotate(0deg)' },
          },
        }}
      />

      <Navbar />

      {/* Background image and flying planes container */}
      <Box
        sx={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100vw',
          height: '100vh',
          pointerEvents: 'none',
          overflow: 'hidden',
          zIndex: 0,
          backgroundImage: 'url(/download.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          opacity: 0.15, // subtle opacity so it doesn't overpower content
          filter: 'brightness(0.8)', // slightly darken so text stands out
        }}
      />

      {/* Flying planes animation above the background image */}
      <Box
        sx={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100vw',
          height: '100vh',
          pointerEvents: 'none',
          overflow: 'hidden',
          zIndex: 1,
        }}
      >
        {[...Array(5)].map((_, i) => (
          <Box
            key={i}
            sx={{
              position: 'absolute',
              top: `${15 + i * 15}%`,
              fontSize: `${16 + i * 6}px`,
              opacity: 0,
              animation: `flyRightFade ${20 + i * 8}s linear infinite`,
              animationDelay: `${-i * 7}s`,
              userSelect: 'none',
            }}
          >
            <AirplaneIcon
              size={16 + i * 6}
              color={`rgba(25, 118, 210, ${0.15 + i * 0.15})`}
            />
          </Box>
        ))}
      </Box>

      {/* Main dashboard content above everything */}
      <Container sx={{ py: 5, position: 'relative', zIndex: 2 }}>
        <Typography variant="h4" fontWeight={700} gutterBottom>
          Search Flights
        </Typography>

        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} mb={4}>
          <TextField
            label="Origin"
            variant="outlined"
            fullWidth
            value={origin}
            onChange={(e) => setOrigin(e.target.value)}
          />
          <TextField
            label="Destination"
            variant="outlined"
            fullWidth
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
          />
          <TextField
            label="Date"
            type="date"
            variant="outlined"
            fullWidth
            InputLabelProps={{ shrink: true }}
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
          <Button
            variant="contained"
            color="primary"
            onClick={handleSearch}
            sx={{ minWidth: 150 }}
          >
            Search
          </Button>
        </Stack>

        {searchDone && (
          <Box>
            <Typography variant="h5" gutterBottom>
              Available Flights
            </Typography>

            {flights.length === 0 ? (
              <Typography>No flights found for your search.</Typography>
            ) : (
              <Stack spacing={2}>
                {flights.map((flight) => (
                  <Paper
                    key={flight.id}
                    elevation={3}
                    onClick={() => handleFlightClick(flight)}
                    sx={{
                      p: 3,
                      cursor: 'pointer',
                      borderLeft: '6px solid #1976d2',
                      '&:hover': { backgroundColor: '#f1f1f1' },
                    }}
                  >
                    <Typography variant="h6">
                      ✈️ {flight.flightName}
                    </Typography>
                    <Typography>
                      📍 {flight.origin} ➝ {flight.destination}
                    </Typography>
                    <Typography>
                      🕒 Departure:{' '}
                      {new Date(flight.departureTime).toLocaleString()}
                    </Typography>
                    <Typography>
                      🛬 Arrival:{' '}
                      {new Date(flight.arrivalTime).toLocaleString()}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Click to select and proceed
                    </Typography>
                  </Paper>
                ))}
              </Stack>
            )}
          </Box>
        )}
      </Container>
    </>
  );
};

export default Dashboard;
