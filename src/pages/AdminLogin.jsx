import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axiosInstance from "../axiosInstance";

const AdminLogin = () => {
  const [form, setForm] = useState({ username: "", password: "" });
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axiosInstance.post("/Admin/login", form);
      localStorage.setItem("adminToken", res.data.token);
      navigate("/admin/dashboard");
    } catch (err) {
      console.error(err);
      alert("Login failed. Check username/password.");
    }
  };

  return (
    <div
      style={{
        background: "linear-gradient(to right, #667eea, #764ba2)",
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "420px",
          padding: "40px",
          background: "#ffffff",
          borderRadius: "16px",
          boxShadow: "0 10px 30px rgba(0, 0, 0, 0.15)",
        }}
      >
        <h2
          style={{
            marginBottom: "30px",
            color: "#5a2a83",
            fontWeight: 700,
            textAlign: "center",
            fontSize: "26px",
            letterSpacing: 1,
          }}
        >
          Admin Login
        </h2>

        <form onSubmit={handleLogin} style={{ display: "flex", flexDirection: "column" }}>
          <input
            type="text"
            placeholder="Username"
            value={form.username}
            onChange={(e) => setForm({ ...form, username: e.target.value })}
            required
            style={{
              marginBottom: "15px",
              padding: "12px 16px",
              borderRadius: "10px",
              border: "1.5px solid #764ba2",
              fontSize: "15px",
              outlineColor: "#5a2a83",
            }}
          />
          <input
            type="password"
            placeholder="Password"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            required
            style={{
              marginBottom: "20px",
              padding: "12px 16px",
              borderRadius: "10px",
              border: "1.5px solid #764ba2",
              fontSize: "15px",
              outlineColor: "#5a2a83",
            }}
          />
          <button
            type="submit"
            style={{
              padding: "12px",
              backgroundColor: "#5a2a83",
              color: "#fff",
              border: "none",
              borderRadius: "10px",
              fontWeight: 600,
              fontSize: "16px",
              cursor: "pointer",
              transition: "background-color 0.3s ease",
            }}
            onMouseEnter={(e) => (e.target.style.backgroundColor = "#442f63")}
            onMouseLeave={(e) => (e.target.style.backgroundColor = "#5a2a83")}
          >
            Login
          </button>
        </form>

        <div
          style={{
            marginTop: "20px",
            display: "flex",
            justifyContent: "space-between",
            fontSize: "14px",
          }}
        >
          <Link to="/admin/forgot-password" style={{ color: "#5a2a83", textDecoration: "none" }}>
            Forgot Password?
          </Link>
          <Link to="/admin/signup" style={{ color: "#5a2a83", textDecoration: "none" }}>
            Sign Up
          </Link>
        </div>

        <div style={{ marginTop: "30px", textAlign: "center" }}>
          <button
            onClick={() => navigate("/login")}
            style={{
              padding: "10px 25px",
              backgroundColor: "#ff9800",
              color: "#fff",
              border: "none",
              borderRadius: "10px",
              fontWeight: "600",
              fontSize: "15px",
              cursor: "pointer",
              boxShadow: "0 4px 12px rgba(255, 152, 0, 0.4)",
              transition: "background-color 0.3s ease",
            }}
            onMouseEnter={(e) => (e.target.style.backgroundColor = "#e68900")}
            onMouseLeave={(e) => (e.target.style.backgroundColor = "#ff9800")}
          >
            User Login
          </button>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;
