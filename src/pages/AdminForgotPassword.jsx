import React, { useState } from "react";
import axiosInstance from "../axiosInstance";

const AdminForgotPassword = () => {
  const [username, setUsername] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axiosInstance.post("/Admin/forgot-password", { username });
      setMessage("Password reset instructions sent!");
    } catch (err) {
      console.error(err);
      setMessage("Failed to process request. Please try again.");
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Admin Forgot Password</h2>
      <form onSubmit={handleSubmit} style={{ display: "inline-block" }}>
        <input
          type="text"
          placeholder="Enter your username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />
        <br />
        <button type="submit">Reset Password</button>
      </form>
      {message && <p>{message}</p>}
    </div>
  );
};

export default AdminForgotPassword;
