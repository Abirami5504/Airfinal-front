import React, { useState } from "react";
import axios from "axios";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(
        "https://localhost:7221/api/User/forgot-password",
        { email, password }
      );
      alert(res.data);
    } catch (error) {
      console.error(error);
      alert("Error resetting password");
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#f5f7fa",
        padding: "20px",
      }}
    >
      <form
        onSubmit={handleSubmit}
        style={{
          backgroundColor: "#ffffff",
          padding: "30px 40px",
          borderRadius: "12px",
          boxShadow: "0 8px 20px rgba(0,0,0,0.1)",
          maxWidth: "400px",
          width: "100%",
          fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <h2 style={{ marginBottom: "25px", color: "#333", textAlign: "center" }}>
          Reset Your Password
        </h2>

        <input
          type="email"
          placeholder="Enter your registered email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          style={{
            padding: "12px 15px",
            marginBottom: "20px",
            borderRadius: "8px",
            border: "1.5px solid #ccc",
            fontSize: "16px",
            transition: "border-color 0.3s ease",
          }}
          onFocus={(e) => (e.target.style.borderColor = "#2563eb")}
          onBlur={(e) => (e.target.style.borderColor = "#ccc")}
        />

        <input
          type="password"
          placeholder="Enter new password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          style={{
            padding: "12px 15px",
            marginBottom: "30px",
            borderRadius: "8px",
            border: "1.5px solid #ccc",
            fontSize: "16px",
            transition: "border-color 0.3s ease",
          }}
          onFocus={(e) => (e.target.style.borderColor = "#2563eb")}
          onBlur={(e) => (e.target.style.borderColor = "#ccc")}
        />

        <button
          type="submit"
          style={{
            backgroundColor: "#2563eb",
            color: "#fff",
            padding: "14px 0",
            borderRadius: "10px",
            fontWeight: "600",
            fontSize: "18px",
            border: "none",
            cursor: "pointer",
            boxShadow: "0 5px 15px rgba(37, 99, 235, 0.4)",
            transition: "background-color 0.3s ease",
          }}
          onMouseEnter={(e) => (e.target.style.backgroundColor = "#1e40af")}
          onMouseLeave={(e) => (e.target.style.backgroundColor = "#2563eb")}
        >
          Reset Password
        </button>
      </form>
    </div>
  );
};

export default ForgotPassword;
