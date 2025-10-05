// src/components/Navbar.jsx
import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/login");
  }

  return (
    <nav style={styles.nav}>
      <div style={styles.left}>
        <Link to="/" style={styles.brand}>SkillSwap</Link>
      </div>

      <div style={styles.right}>
        {user ? (
          <>
            <Link to="/skills" style={styles.link}>All Skills</Link>
            <Link to="/add-skill" style={styles.link}>Add Skill</Link>
            <Link to="/my-skills" style={styles.link}>My Skills</Link>
            <Link to="/requests" style={styles.link}>Requests</Link>

            <span style={styles.greeting}>Hi, {user.name}</span>
            <button onClick={handleLogout} style={styles.logoutBtn}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login" style={styles.link}>Login</Link>
            <Link to="/register" style={styles.link}>Register</Link>
          </>
        )}
      </div>
    </nav>
  );
}

const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    background: "#111827",
    padding: "10px 20px",
    color: "#fff",
    boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
  },
  left: {
    display: "flex",
    alignItems: "center",
    gap: 12,
  },
  brand: {
    color: "#fff",
    fontWeight: 700,
    fontSize: 18,
    textDecoration: "none",
  },
  right: {
    display: "flex",
    alignItems: "center",
    gap: 14,
  },
  link: {
    color: "#e6eef8",
    textDecoration: "none",
    fontSize: 15,
  },
  greeting: {
    color: "#fff",
    marginLeft: 8,
    fontSize: 14,
  },
  logoutBtn: {
    background: "#ef4444",
    border: "none",
    color: "#fff",
    padding: "6px 10px",
    borderRadius: 8,
    cursor: "pointer",
  },
};
