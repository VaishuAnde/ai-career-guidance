import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Public Pages
import Home from "../pages/Home";
import Login from "../pages/Login";
import Register from "../pages/Register";
import RoleSelect from "../pages/RoleSelect";
import NotFound from "../pages/NotFound";

// Seeker Pages
import DashboardSeeker from "../pages/DashboardSeeker";
import SeekerProfileSetup from "../pages/SeekerProfileSetup";

// Mentor Pages
import DashboardMentor from "../pages/DashboardMentor";
import MentorProfileSetup from "../pages/MentorProfileSetup";

// Shared Components
import ProtectedRoute from "../components/ProtectedRoute";
import MentorshipChat from "../pages/MentorshipChat";

const MainRouter = () => {
  return (
    <Router>
      <Routes>
        {/* =======================
            🌐 Public Routes
        ======================= */}
        <Route path="/" element={<Home />} />
        <Route path="/role-select" element={<RoleSelect />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* =======================
            🎯 Seeker Routes
        ======================= */}
        <Route
          path="/seeker/profile"
          element={
            <ProtectedRoute>
              <SeekerProfileSetup />
            </ProtectedRoute>
          }
        />
        <Route
          path="/seeker/dashboard"
          element={
            <ProtectedRoute>
              <DashboardSeeker />
            </ProtectedRoute>
          }
        />
        {/* 💬 Seeker Chat Page */}
        <Route
          path="/seeker/chat"
          element={
            <ProtectedRoute>
              <MentorshipChat />
            </ProtectedRoute>
          }
        />

        {/* =======================
            🧑‍🏫 Mentor Routes
        ======================= */}
        <Route
          path="/mentor/profile"
          element={
            <ProtectedRoute>
              <MentorProfileSetup />
            </ProtectedRoute>
          }
        />
        <Route
          path="/mentor/dashboard"
          element={
            <ProtectedRoute>
              <DashboardMentor />
            </ProtectedRoute>
          }
        />
        {/* 💬 Mentor Chat Page */}
        <Route
          path="/mentor/chat"
          element={
            <ProtectedRoute>
              <MentorshipChat />
            </ProtectedRoute>
          }
        />

        {/* =======================
            🚫 Not Found Page
        ======================= */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  );
};

export default MainRouter;
