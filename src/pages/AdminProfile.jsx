import React, { useState, useEffect } from "react";
import axiosInstance from "../axiosInstance";

const AdminProfile = () => {
  const [admin, setAdmin] = useState({
    username: "",
    Name: "",
    Age: "",
    Phone: "",
    Gender: ""
  });
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({});

  // Fetch admin details
  const fetchAdmin = async () => {
    try {
      setLoading(true);
      const res = await axiosInstance.get("/Admin/details");
      const data = res.data;
      setAdmin({
        username: data.username || "",
        Name: data.Name || data.name || "",
        Age: data.Age || data.age || "",
        Phone: data.Phone || data.phone || "",
        Gender: data.Gender || data.gender || ""
      });
    } catch (err) {
      console.error("Fetch error:", err);
      alert("Failed to fetch admin details.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAdmin();
  }, []);

  // Open modal & set form data from admin info
  const openModal = () => {
    setFormData(admin);
    setIsModalOpen(true);
  };

  // Close modal without saving
  const closeModal = () => {
    setIsModalOpen(false);
  };

  // Handle form field change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  // Save updated profile
  const handleSave = async () => {
    try {
      const res = await axiosInstance.put("/Admin/update", {
        Name: formData.Name,
        Age: Number(formData.Age),
        Phone: formData.Phone,
        Gender: formData.Gender
      });
      setAdmin({
        username: res.data.username || "",
        Name: res.data.Name || res.data.name || "",
        Age: res.data.Age || res.data.age || "",
        Phone: res.data.Phone || res.data.phone || "",
        Gender: res.data.Gender || res.data.gender || ""
      });
      setIsModalOpen(false);
      alert("Profile updated successfully!");
    } catch (err) {
      console.error("Update error:", err);
      alert("Failed to update profile.");
    }
  };

  if (loading) return <p style={styles.loading}>Loading profile...</p>;

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.heading}>My Profile</h2>
        <div style={styles.info}>
          <p><strong>Username:</strong> {admin.username}</p>
          <p><strong>Name:</strong> {admin.Name}</p>
          <p><strong>Age:</strong> {admin.Age}</p>
          <p><strong>Phone:</strong> {admin.Phone}</p>
          <p><strong>Gender:</strong> {admin.Gender}</p>
          <button onClick={openModal} style={styles.editButton}>Edit Profile</button>
        </div>
      </div>

      {/* Modal Overlay */}
      {isModalOpen && (
        <div style={styles.modalOverlay} onClick={closeModal}>
          <div style={styles.modalContent} onClick={e => e.stopPropagation()}>
            <h3 style={styles.modalHeading}>Edit Profile</h3>

            <label style={styles.label}>
              Name
              <input
                name="Name"
                value={formData.Name}
                onChange={handleChange}
                style={styles.input}
                required
              />
            </label>

            <label style={styles.label}>
              Age
              <input
                name="Age"
                type="number"
                min="0"
                value={formData.Age}
                onChange={handleChange}
                style={styles.input}
                required
              />
            </label>

            <label style={styles.label}>
              Phone
              <input
                name="Phone"
                type="tel"
                pattern="[0-9+ -]*"
                value={formData.Phone}
                onChange={handleChange}
                style={styles.input}
                required
              />
            </label>

            <label style={styles.label}>
              Gender
              <select
                name="Gender"
                value={formData.Gender}
                onChange={handleChange}
                style={styles.select}
                required
              >
                <option value="" disabled>Select Gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
                <option value="Prefer not to say">Prefer not to say</option>
              </select>
            </label>

            <div style={styles.modalButtonRow}>
              <button onClick={handleSave} style={styles.saveButton}>Save</button>
              <button onClick={closeModal} style={styles.cancelButton}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const styles = {
  loading: {
    fontSize: "18px",
    color: "#555",
    textAlign: "center",
    marginTop: "50px",
  },
  container: {
    minHeight: "100vh",
    background: "linear-gradient(120deg, #84fab0 0%, #8fd3f4 100%)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "30px",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  },
  card: {
    backgroundColor: "white",
    padding: "35px 40px",
    borderRadius: "14px",
    boxShadow: "0 12px 24px rgba(0,0,0,0.15)",
    width: "100%",
    maxWidth: "450px",
    textAlign: "center",
  },
  heading: {
    marginBottom: "25px",
    fontWeight: "700",
    fontSize: "28px",
    color: "#333",
  },
  info: {
    fontSize: "16px",
    color: "#444",
    lineHeight: "1.6",
  },
  editButton: {
    marginTop: "25px",
    backgroundColor: "#667eea",
    border: "none",
    color: "white",
    padding: "12px 30px",
    fontSize: "16px",
    borderRadius: "10px",
    cursor: "pointer",
    transition: "background-color 0.3s ease",
  },
  modalOverlay: {
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0,0,0,0.5)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 1000,
  },
  modalContent: {
    backgroundColor: "#fff",
    borderRadius: "12px",
    padding: "30px",
    width: "100%",
    maxWidth: "420px",
    boxShadow: "0 15px 35px rgba(0,0,0,0.3)",
    position: "relative",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  },
  modalHeading: {
    marginBottom: "20px",
    fontWeight: "700",
    fontSize: "24px",
    color: "#333",
    textAlign: "center",
  },
  label: {
    display: "block",
    marginBottom: "15px",
    fontWeight: "600",
    color: "#555",
    fontSize: "15px",
  },
  input: {
    width: "100%",
    padding: "12px 15px",
    borderRadius: "8px",
    border: "1.8px solid #ccc",
    fontSize: "15px",
    boxSizing: "border-box",
  },
  select: {
    width: "100%",
    padding: "12px 15px",
    borderRadius: "8px",
    border: "1.8px solid #ccc",
    fontSize: "15px",
    backgroundColor: "white",
    cursor: "pointer",
  },
  modalButtonRow: {
    display: "flex",
    justifyContent: "space-between",
    marginTop: "30px",
  },
  saveButton: {
    backgroundColor: "#38a169",
    border: "none",
    color: "white",
    padding: "12px 35px",
    fontSize: "16px",
    borderRadius: "10px",
    cursor: "pointer",
  },
  cancelButton: {
    backgroundColor: "#e53e3e",
    border: "none",
    color: "white",
    padding: "12px 35px",
    fontSize: "16px",
    borderRadius: "10px",
    cursor: "pointer",
  }
};

export default AdminProfile;
