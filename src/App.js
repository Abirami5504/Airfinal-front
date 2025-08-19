import theme from "./theme";
import Container from "@mui/material/Container";
import CssBaseline from "@mui/material/CssBaseline";
import { ThemeProvider } from "@mui/material/styles";
import Landing from "./pages/Landing";
import Navbar from "./components/Navbar";
import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/LoginPage";
import Dashboard from "./pages/Dashboard";
import RegisterPage from "./pages/RegisterPage";
import ForgotPassword from "./pages/ForgotPassword";
import SelectSeat from "./pages/SelectSeat";
import ConfirmBooking from "./pages/ConfirmBookingPage";
import PassengerDetails from "./pages/PassengerDetails";
import PrintTicket from "./pages/PrintTicket";
import TicketPage from "./pages/TicketPage";
import MyBookings from "./components/MyBookings";
import UserProfile from "./components/UserProfile";
import AdminLogin from "./pages/AdminLogin";
import AdminDashboard from "./pages/AdminDashboard";
import { AuthProvider } from "./auth/AuthContext";
import AddFlight from "./pages/AddFlight";
import AdminProfile from "./pages/AdminProfile";
import EditFlight from "./pages/EditFlight";
import AdminFlights from "./pages/AdminFlights";
import DeleteFlight from "./pages/DeleteFlight";
import AdminSignup from "./pages/AdminSignup";
import AdminForgotPassword from "./pages/AdminForgotPassword";
import LandingPage from "./pages/LandingPage";
function App() {
  return (
    <AuthProvider>
      <ThemeProvider theme={theme}>
        <CssBaseline />

      <Router>
      
        <Routes>
          {/* User Routes */}
          <Route path="/" element={<LandingPage />} />   {/* New landing */}

          <Route path="/" element={<Login />} />
          <Route path="/login" element={<Login />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/select-seat/:flightId" element={<SelectSeat />} />
          <Route path="/confirm-booking" element={<ConfirmBooking />} />
          <Route path="/passenger-details/:flightId/:seatNumber" element={<PassengerDetails />} />
          <Route path="/print-ticket" element={<PrintTicket />} />
          <Route path="/ticket" element={<TicketPage />} />
          <Route path="/my-bookings" element={<MyBookings />} />
          <Route path="/profile" element={<UserProfile />} />

          {/* Admin Routes */}
          <Route path="/admin-login" element={<AdminLogin />} />
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
          <Route path="/admin" element={<Navigate to="/admin/login" />} />
          <Route path='/admin/add-flight' element={<AddFlight/>}/>
          <Route path="/admin/my-profile" element={<AdminProfile/>} />
          <Route path="/admin/my-flights" element={<AdminFlights />} />
          <Route path="/admin/edit-flight/:id" element={<EditFlight />} />
          <Route path="/admin/delete-flight" element ={<DeleteFlight/>} />
          <Route path="/admin/forgot-password" element={<AdminForgotPassword />} />
          <Route path="/admin/signup" element={<AdminSignup />} />





                    <Route path="/" element={<Landing />} />

          {/* Catch-all route */}
          <Route path="*" element={<h2>Page Not Found</h2>} />
        </Routes>
      </Router>
          </ThemeProvider>
    </AuthProvider>
  );
}

export default App;
