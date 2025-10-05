import React, { useEffect, useState } from "react";
import api from "../api/axios";

export default function MySkills() {
  const [skills, setSkills] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchSkills = async () => {
      try {
        const res = await api.get("/skills/mine");
        setSkills(res.data);
      } catch (err) {
        console.error(err);
        setError(err.response?.data?.msg || "Failed to load skills");
      }
    };
    fetchSkills();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this skill?")) return;
    try {
      await api.delete(`/skills/${id}`);
      setSkills(skills.filter((s) => s._id !== id));
    } catch (err) {
      console.error(err);
      setError("Failed to delete skill");
    }
  };

  return (
    <div style={{ padding: 20, textAlign: "center" }}>
      <h2>My Skills</h2>
      {error && <p style={{ color: "red" }}>{error}</p>}
      {skills.length === 0 ? (
        <p>No skills added yet.</p>
      ) : (
        <ul style={{ listStyle: "none", padding: 0 }}>
          {skills.map((skill) => (
            <li key={skill._id} style={styles.card}>
              <h3>{skill.title}</h3>
              <p><b>Category:</b> {skill.category}</p>
              <p>{skill.description}</p>
              <button onClick={() => handleDelete(skill._id)} style={styles.deleteBtn}>
                Delete
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

const styles = {
  card: {
    background: "#f9f9f9",
    borderRadius: "10px",
    padding: "15px",
    margin: "10px auto",
    width: "350px",
    boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
  },
  deleteBtn: {
    background: "#f44336",
    border: "none",
    color: "white",
    padding: "6px 10px",
    borderRadius: "6px",
    cursor: "pointer",
  },
};
