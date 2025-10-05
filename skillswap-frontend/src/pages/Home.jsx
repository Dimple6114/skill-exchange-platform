import React from "react";
import { useAuth } from "../context/AuthContext";

export default function Home() {
  const { user } = useAuth();

  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>Welcome to SkillSwap 🚀</h1>
      {user ? (
        <p style={styles.text}>
          Glad to have you back, <strong>{user.name}</strong>!
        </p>
      ) : (
        <p style={styles.text}>Login or register to start swapping skills.</p>
      )}
    </div>
  );
}

const styles = {
  container: {
    minHeight: "70vh",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    textAlign: "center",
  },
  heading: { fontSize: "28px", color: "#333", marginBottom: "12px" },
  text: { fontSize: "16px", color: "#555" },
};
