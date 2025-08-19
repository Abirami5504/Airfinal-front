import React, { useEffect, useState, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../auth/AuthContext';
import Navbar from '../components/Navbar';

const Profile = () => {
  const { userInfo } = useContext(AuthContext);
  const [profile, setProfile] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({});

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem('token');
        const res = await axios.get(`https://localhost:7221/api/User/${userInfo.id}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        setProfile(res.data);
        setFormData(res.data);
      } catch (err) {
        console.error('Error fetching profile:', err);
      }
    };
    if (userInfo?.id) fetchProfile();
  }, [userInfo]);

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSave = async () => {
    try {
      const token = localStorage.getItem('token');
      await axios.put(`https://localhost:7221/api/User/${userInfo.id}`, formData, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setProfile(formData);
      setIsEditing(false);
    } catch (err) {
      console.error('Error updating profile:', err);
      alert("Failed to update profile.");
    }
  };

  if (!profile) return <p style={styles.loading}>Loading data...</p>;

  return (
    <>
      <Navbar />
      <div style={styles.pageBackground}>
        <div style={styles.card}>
          <h1 style={styles.title}>My Profile</h1>

          {isEditing ? (
            <form style={styles.form} onSubmit={e => { e.preventDefault(); handleSave(); }}>
              <label style={styles.label} htmlFor="name">Name</label>
              <input
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Name"
                style={styles.input}
                required
              />

              <label style={styles.label} htmlFor="email">Email</label>
              <input
                id="email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Email"
                style={styles.input}
                required
              />

              <div style={styles.buttonGroup}>
                <button type="submit" style={{ ...styles.button, ...styles.saveButton }}>Save</button>
                <button
                  type="button"
                  style={{ ...styles.button, ...styles.cancelButton }}
                  onClick={() => setIsEditing(false)}
                >
                  Cancel
                </button>
              </div>
            </form>
          ) : (
            <div style={styles.info}>
              <p><strong>Name:</strong> {profile.name}</p>
              <p><strong>Email:</strong> {profile.email}</p>
              <button style={styles.editButton} onClick={() => setIsEditing(true)}>
                Edit Profile
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

const styles = {
  pageBackground: {
    minHeight: 'calc(100vh - 64px)', // assuming navbar height ~64px
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    padding: '40px 20px',
  },
  card: {
    backgroundColor: 'white',
    borderRadius: '16px',
    boxShadow: '0 20px 40px rgba(0, 0, 0, 0.15)',
    padding: '40px 50px',
    width: '100%',
    maxWidth: '480px',
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    color: '#333',
  },
  title: {
    fontSize: '32px',
    fontWeight: '700',
    marginBottom: '30px',
    textAlign: 'center',
    color: '#333',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
  },
  label: {
    marginBottom: '8px',
    fontWeight: '600',
    color: '#555',
    fontSize: '14px',
  },
  input: {
    padding: '14px 18px',
    fontSize: '16px',
    borderRadius: '10px',
    border: '2px solid #ddd',
    marginBottom: '24px',
    outline: 'none',
    transition: 'border-color 0.3s ease',
  },
  buttonGroup: {
    display: 'flex',
    justifyContent: 'space-between',
    gap: '15px',
  },
  button: {
    flex: 1,
    padding: '14px 0',
    fontSize: '16px',
    fontWeight: '700',
    borderRadius: '12px',
    cursor: 'pointer',
    border: 'none',
    transition: 'background-color 0.3s ease',
    color: 'white',
  },
  saveButton: {
    backgroundColor: '#667eea',
    boxShadow: '0 4px 15px rgba(102, 126, 234, 0.5)',
  },
  cancelButton: {
    backgroundColor: '#aaa',
    boxShadow: '0 4px 15px rgba(170, 170, 170, 0.5)',
  },
  info: {
    fontSize: '18px',
    lineHeight: '1.5',
    marginBottom: '30px',
  },
  editButton: {
    width: '100%',
    padding: '14px 0',
    fontSize: '18px',
    fontWeight: '700',
    borderRadius: '12px',
    backgroundColor: '#667eea',
    color: 'white',
    border: 'none',
    cursor: 'pointer',
    boxShadow: '0 4px 15px rgba(102, 126, 234, 0.5)',
    transition: 'background-color 0.3s ease',
  },
  loading: {
    textAlign: 'center',
    marginTop: '60px',
    fontSize: '20px',
    color: '#eee',
  },
};

export default Profile;
