// src/context/AuthContext.jsx
import React, { createContext, useContext, useEffect, useState } from "react";
import api, { setAuthToken } from "../api/axios";

const AuthContext = createContext();

export function useAuth() {
  return useContext(AuthContext);
}

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem("token"));
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(!!token);

  // hydrate user when token exists
  useEffect(() => {
    async function hydrate() {
      if (!token) {
        setUser(null);
        setLoading(false);
        setAuthToken(null);
        return;
      }
      try {
        setAuthToken(token);
        const res = await api.get("/auth/me");
        setUser(res.data);
      } catch (err) {
        console.error("Failed to fetch current user:", err?.response?.data || err.message);
        // invalid token -> clear it
        localStorage.removeItem("token");
        setToken(null);
        setUser(null);
        setAuthToken(null);
      } finally {
        setLoading(false);
      }
    }
    hydrate();
  }, [token]);

  // login helper used by pages (optional — pages may set token directly)
  async function loginWithToken(newToken) {
    localStorage.setItem("token", newToken);
    setToken(newToken);
    setAuthToken(newToken);
    // hydrate will run because token state changes
  }

  function logout() {
    localStorage.removeItem("token");
    setToken(null);
    setUser(null);
    setAuthToken(null);
  }

  return (
    <AuthContext.Provider value={{ token, user, loading, setUser, loginWithToken, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
