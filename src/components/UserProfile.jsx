import React, { useEffect, useState } from "react";
import { getUserProfile, updateUserProfile } from "../api/api";

const UserProfile = () => {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState({});
  const [error, setError] = useState("");

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      setLoading(true);
      const res = await getUserProfile();
      setProfile(res.data);
      setFormData(res.data);
    } catch (err) {
      console.error(err);
      setError("Failed to load profile.");
    } finally {
      setLoading(false);
    }
  };

  const handleEditClick = () => {
    setEditing(true);
  };

  const handleCancelClick = () => {
    setFormData(profile);
    setEditing(false);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSaveClick = async () => {
    try {
      await updateUserProfile(formData);
      setProfile(formData);
      setEditing(false);
      alert("Profile updated successfully!");
    } catch (err) {
      console.error(err);
      setError("Failed to update profile.");
    }
  };

  if (loading) return <p>Loading profile...</p>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;

  return (
    <div style={styles.container}>
      <h2>User Profile</h2>

      {editing ? (
        <div style={styles.form}>
          <label>
            Full Name:
            <input
              name="fullName"
              value={formData.fullName || ""}
              onChange={handleChange}
            />
          </label>
          <label>
            Email:
            <input
              name="email"
              value={formData.email || ""}
              onChange={handleChange}
            />
          </label>
          <label>
            Phone:
            <input
              name="phone"
              value={formData.phone || ""}
              onChange={handleChange}
            />
          </label>

          <div style={styles.buttonRow}>
            <button onClick={handleSaveClick} style={styles.saveBtn}>
              Save
            </button>
            <button onClick={handleCancelClick} style={styles.cancelBtn}>
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <div style={styles.profileInfo}>
          <p><strong>Full Name:</strong> {profile.fullName}</p>
          <p><strong>Email:</strong> {profile.email}</p>
          <p><strong>Phone:</strong> {profile.phone}</p>

          <button onClick={handleEditClick} style={styles.editBtn}>
            Edit Profile
          </button>
        </div>
      )}
    </div>
  );
};

const styles = {
  container: {
    padding: "20px",
    maxWidth: "500px",
    margin: "20px auto",
    border: "1px solid #ddd",
    borderRadius: "10px",
    backgroundColor: "#f9f9f9",
  },
  profileInfo: {
    lineHeight: "1.8",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  },
  buttonRow: {
    display: "flex",
    gap: "10px",
    marginTop: "10px",
  },
  editBtn: {
    padding: "8px 12px",
    backgroundColor: "#0066cc",
    color: "white",
    border: "none",
    cursor: "pointer",
  },
  saveBtn: {
    padding: "8px 12px",
    backgroundColor: "green",
    color: "white",
    border: "none",
    cursor: "pointer",
  },
  cancelBtn: {
    padding: "8px 12px",
    backgroundColor: "gray",
    color: "white",
    border: "none",
    cursor: "pointer",
  },
};

export default UserProfile;
