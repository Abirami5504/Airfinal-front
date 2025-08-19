import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const RegisterPage = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    gender: "",
    contactNumber: "",
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      await axios.post("https://localhost:7221/api/User/register", formData);
      alert("Registration Successful!");
      navigate("/login");
    } catch (error) {
      alert("Registration Failed");
      console.error(error);
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: `linear-gradient(135deg, #667eea 0%, #764ba2 100%)`,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "20px",
        position: "relative",
        overflow: "hidden",
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      }}
    >
      {/* Soft abstract circles */}
      <div
        style={{
          position: "absolute",
          width: "400px",
          height: "400px",
          background: "rgba(255, 255, 255, 0.1)",
          borderRadius: "50%",
          top: "-100px",
          left: "-100px",
          filter: "blur(80px)",
          zIndex: 1,
        }}
      />
      <div
        style={{
          position: "absolute",
          width: "300px",
          height: "300px",
          background: "rgba(255, 255, 255, 0.15)",
          borderRadius: "50%",
          bottom: "-80px",
          right: "-80px",
          filter: "blur(100px)",
          zIndex: 1,
        }}
      />

      <form
        onSubmit={handleRegister}
        style={{
          position: "relative",
          backgroundColor: "#fff",
          padding: "40px 50px",
          borderRadius: "16px",
          boxShadow: "0 20px 50px rgba(0,0,0,0.15)",
          maxWidth: "420px",
          width: "100%",
          zIndex: 2,
          display: "flex",
          flexDirection: "column",
        }}
      >
        <h2
          style={{
            marginBottom: "30px",
            textAlign: "center",
            color: "#333",
            fontWeight: "700",
            fontSize: "28px",
          }}
        >
          Create Account
        </h2>

        {[
          { name: "fullName", placeholder: "Full Name", type: "text" },
          { name: "email", placeholder: "Email", type: "email" },
          { name: "password", placeholder: "Password", type: "password" },
          { name: "gender", placeholder: "Gender", type: "text" },
          { name: "contactNumber", placeholder: "Contact Number", type: "text" },
        ].map(({ name, placeholder, type }) => (
          <input
            key={name}
            type={type}
            name={name}
            placeholder={placeholder}
            required
            onChange={handleChange}
            style={{
              padding: "14px 16px",
              marginBottom: "20px",
              borderRadius: "10px",
              border: "1.8px solid #ccc",
              fontSize: "16px",
              transition: "border-color 0.3s ease",
              outline: "none",
            }}
            onFocus={(e) => (e.target.style.borderColor = "#764ba2")}
            onBlur={(e) => (e.target.style.borderColor = "#ccc")}
          />
        ))}

        <button
          type="submit"
          style={{
            backgroundColor: "#764ba2",
            color: "#fff",
            fontWeight: "600",
            fontSize: "18px",
            padding: "14px 0",
            borderRadius: "12px",
            border: "none",
            cursor: "pointer",
            boxShadow: "0 8px 20px rgba(118, 75, 162, 0.35)",
            transition: "background-color 0.3s ease",
          }}
          onMouseEnter={(e) => (e.target.style.backgroundColor = "#5e368d")}
          onMouseLeave={(e) => (e.target.style.backgroundColor = "#764ba2")}
        >
          Register
        </button>
      </form>
    </div>
  );
};

export default RegisterPage;
