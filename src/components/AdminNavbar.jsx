import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const AdminNavbar = () => {
  const navigate = useNavigate();
  const [hovered, setHovered] = useState(null);

  const buttons = [
    {
      label: "Add Flight",
      path: "/admin/add-flight",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="18"
          height="18"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          viewBox="0 0 24 24"
          style={{ marginRight: "8px" }}
        >
          <line x1="12" y1="5" x2="12" y2="19"></line>
          <line x1="5" y1="12" x2="19" y2="12"></line>
        </svg>
      ),
      bgColor: "#1f2937",
      hoverColor: "#2563eb",
    },
    {
      label: "My Flights",
      path: "/admin/my-flights",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="18"
          height="18"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          viewBox="0 0 24 24"
          style={{ marginRight: "8px" }}
        >
          <circle cx="12" cy="12" r="10"></circle>
          <line x1="12" y1="8" x2="12" y2="12"></line>
          <line x1="12" y1="16" x2="12" y2="16"></line>
        </svg>
      ),
      bgColor: "#1f2937",
      hoverColor: "#2563eb",
    },
    {
      label: "My Profile",
      path: "/admin/my-profile",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="18"
          height="18"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          viewBox="0 0 24 24"
          style={{ marginRight: "8px" }}
        >
          <circle cx="12" cy="7" r="4"></circle>
          <path d="M5.5 21a6.5 6.5 0 0113 0"></path>
        </svg>
      ),
      bgColor: "#1f2937",
      hoverColor: "#2563eb",
    },
    {
      label: "Delete Flight",
      path: "/admin/delete-flight",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="18"
          height="18"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          viewBox="0 0 24 24"
          style={{ marginRight: "8px" }}
        >
          <line x1="18" y1="6" x2="6" y2="18"></line>
          <line x1="6" y1="6" x2="18" y2="18"></line>
        </svg>
      ),
      bgColor: "#1f2937",
      hoverColor: "#dc2626",
    },
    {
      label: "Logout",
      path: null,
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="18"
          height="18"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          viewBox="0 0 24 24"
          style={{ marginRight: "8px" }}
        >
          <path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4"></path>
          <polyline points="16 17 21 12 16 7"></polyline>
          <line x1="21" y1="12" x2="9" y2="12"></line>
        </svg>
      ),
      bgColor: "#dc2626",
      hoverColor: "#b91c1c",
    },
  ];

  const logout = () => {
    localStorage.removeItem("adminToken");
    navigate("/admin-login");
  };

  return (
    <nav
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "16px 32px",
        backgroundColor: "#111827",
        boxShadow: "0 4px 15px rgba(0,0,0,0.3)",
        borderRadius: "8px",
        marginBottom: "30px",
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      }}
    >
      <div
        style={{
          fontWeight: "800",
          fontSize: "28px",
          color: "#f9fafb",
          letterSpacing: "1.2px",
        }}
      >
        AeroFly Admin
      </div>

      <div style={{ display: "flex", alignItems: "center" }}>
        {buttons.map(({ label, path, icon, bgColor, hoverColor }) => (
          <button
            key={label}
            onClick={() => (label === "Logout" ? logout() : navigate(path))}
            onMouseEnter={() => setHovered(label)}
            onMouseLeave={() => setHovered(null)}
            style={{
              display: "flex",
              alignItems: "center",
              backgroundColor: hovered === label ? hoverColor : bgColor,
              color: "#f9fafb",
              border: "none",
              borderRadius: "8px",
              padding: "10px 18px",
              marginLeft: "15px",
              fontWeight: "600",
              fontSize: "15px",
              cursor: "pointer",
              boxShadow:
                hovered === label
                  ? "0 8px 20px rgba(0, 0, 0, 0.4)"
                  : "0 4px 10px rgba(0, 0, 0, 0.2)",
              transition: "all 0.3s ease",
            }}
            aria-label={label}
          >
            {icon}
            {label}
          </button>
        ))}
      </div>
    </nav>
  );
};

export default AdminNavbar;
