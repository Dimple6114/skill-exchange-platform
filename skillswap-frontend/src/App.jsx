import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Home from "./pages/Home";
import Skills from "./pages/Skills";
import ProtectedRoute from "./components/ProtectedRoute";
import AddSkill from './pages/AddSkill';
import MySkills from './pages/MySkills';
import Requests from './pages/Requests';

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/skills" element={<ProtectedRoute><Skills /></ProtectedRoute>} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/add-skill" element={<ProtectedRoute><AddSkill /></ProtectedRoute>} />
<Route path="/my-skills" element={<ProtectedRoute><MySkills /></ProtectedRoute>} />
<Route path="/requests" element={<ProtectedRoute><Requests /></ProtectedRoute>} />

      </Routes>
    </BrowserRouter>
  );
}
