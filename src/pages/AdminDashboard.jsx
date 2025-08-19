import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axiosInstance from "../axiosInstance";
import AdminNavbar from "../components/AdminNavbar";

const AdminDashboard = () => {
  const [adminProfile, setAdminProfile] = useState({ username: "", email: "" });
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("adminToken");
    if (!token) {
      navigate("/admin-login");
    } else {
      fetchAdminProfile();
    }
  }, [navigate]);

  const fetchAdminProfile = async () => {
    try {
      const res = await axiosInstance.get("/Admin/details");
      setAdminProfile(res.data);
    } catch (err) {
      console.error(err);
      alert("Failed to fetch admin profile.");
    }
  };

  const logout = () => {
    localStorage.removeItem("adminToken");
    navigate("/admin-login");
  };

  const navButtonStyle = {
    padding: "10px 18px",
    borderRadius: "6px",
    margin: "0 8px",
    backgroundColor: "#ffffff22",
    color: "white",
    border: "1px solid #ffffff55",
    fontWeight: "500",
    cursor: "pointer",
    transition: "background 0.3s, transform 0.2s",
  };

  const navBar = (
    <nav
      style={{
        background: "#003580",
        padding: "12px 24px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        position: "sticky",
        top: 0,
        zIndex: 1000,
        boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
        borderRadius: "0 0 10px 10px",
      }}
    >
      <div style={{ fontSize: "22px", fontWeight: "700", color: "white" }}>
        ✈️ AeroFly Admin
      </div>
      <div>
        <button
          style={navButtonStyle}
          onClick={() => navigate("/admin/add-flight")}
        >
          Add Flight
        </button>
        <button
          style={navButtonStyle}
          onClick={() => navigate("/admin/my-flights")}
        >
          My Flights
        </button>
        <button
          style={navButtonStyle}
          onClick={() => navigate("/admin/my-profile")}
        >
          My Profile
        </button>
        <button
          style={navButtonStyle}
          onClick={() => navigate("/admin/delete-flight")}
        >
          Delete Flight
        </button>
        <button
          style={{ ...navButtonStyle, backgroundColor: "#d9534f", border: "none" }}
          onClick={logout}
        >
          Logout
        </button>
      </div>
    </nav>
  );

  return (
    <>
    <AdminNavbar />
    <div
      style={{
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
        background: "#f4f7fb",
        minHeight: "100vh",
      }}
    >

      <div
        style={{
          maxWidth: "900px",
          margin: "40px auto",
          padding: "20px",
          backgroundColor: "white",
          borderRadius: "12px",
          boxShadow: "0 8px 24px rgba(0,0,0,0.08)",
          textAlign: "center",
        }}
      >
        <h2 style={{ color: "#003580", marginBottom: "10px" }}>
          Welcome, {adminProfile.username || "Admin"}
        </h2>
        {adminProfile.email && (
          <p style={{ color: "#555", fontSize: "16px", marginBottom: "10px" }}>
            Email: {adminProfile.email}
          </p>
        )}
        <p style={{ fontSize: "15px", color: "#666" }}>
          Use the navigation bar above to manage flights, view bookings, or update your profile.
        </p>
      </div>
    </div>
  </>
  );
};

export default AdminDashboard;
