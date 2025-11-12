// ✅ src/pages/DashboardSeeker.jsx
import React, { useState } from "react";
import {
  Brain,
  Compass,
  Users,
  LogOut,
  Menu,
  X,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { signOut } from "firebase/auth";
import { auth } from "../firebase/firebaseConfig";
import Assessment from "./Assessment";
import Exploration from "./Exploration";
import MentorMatch from "./MentorMatch";
import NotificationBell from "../components/NotificationBell";

export default function DashboardSeeker() {
  const [activeTab, setActiveTab] = useState("assessment");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();

  // ✅ Logout Functionality
  const handleLogout = async () => {
    try {
      await signOut(auth);
      navigate("/login");
    } catch (error) {
      console.error("Logout failed:", error);
      alert("Failed to logout. Please try again.");
    }
  };

  const tabs = [
    { id: "assessment", label: "Career Assessment", icon: Brain },
    { id: "exploration", label: "Career Exploration", icon: Compass },
    { id: "mentors", label: "Mentor Match", icon: Users },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case "assessment":
        return <Assessment />;
      case "exploration":
        return <Exploration />;
      case "mentors":
        return <MentorMatch />;
      default:
        return null;
    }
  };

  return (
    <div className="flex h-screen bg-[#F6F8F8] text-[#234646]">
      {/* ================= Sidebar ================= */}
      <div
        className={`${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        } fixed inset-y-0 left-0 z-30 w-64 transform bg-[#234646] text-white transition-transform duration-300 md:translate-x-0 md:static md:inset-0 shadow-xl`}
      >
        {/* Brand Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#2E5E5E] bg-[#234646]">
          <h1 className="text-2xl font-extrabold text-[#FF877E] tracking-wide drop-shadow-sm">
            CareerCraft
          </h1>
          <button
            className="md:hidden text-white hover:text-[#FF877E]"
            onClick={() => setSidebarOpen(false)}
          >
            <X size={22} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="mt-6 space-y-2 px-4">
          {tabs.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setActiveTab(id)}
              className={`flex items-center w-full px-4 py-2 rounded-lg text-left font-medium transition-colors duration-200 ${
                activeTab === id
                  ? "bg-[#3A7575] text-white shadow-md"
                  : "text-gray-300 hover:bg-[#2E5E5E] hover:text-white"
              }`}
            >
              <Icon className="mr-3" size={20} />
              {label}
            </button>
          ))}
        </nav>

        {/* ✅ Functional Logout Button */}
        <div className="absolute bottom-0 w-full p-4 border-t border-[#2E5E5E] bg-[#234646]">
          <button
            onClick={handleLogout}
            className="flex items-center justify-center w-full px-4 py-2 bg-[#FF877E] text-white font-semibold rounded-lg hover:bg-[#EB948C] shadow-md transition-all duration-200"
          >
            <LogOut className="mr-2" size={18} /> Logout
          </button>
        </div>
      </div>

      {/* ================= Main Content ================= */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* ===== Topbar ===== */}
        <header className="flex items-center justify-between bg-white shadow-md px-6 py-4 border-b border-gray-200 sticky top-0 z-20">
          <div className="flex items-center space-x-3">
            {/* Mobile Menu */}
            <button
              className="md:hidden text-[#234646]"
              onClick={() => setSidebarOpen(true)}
            >
              <Menu size={24} />
            </button>

            {/* Active Tab Label */}
            <h2 className="text-2xl font-bold text-[#234646] tracking-wide">
              {tabs.find((t) => t.id === activeTab)?.label}
            </h2>
          </div>

          {/* Profile + Notifications */}
          <div className="flex items-center space-x-5">
            <NotificationBell /> {/* 🔔 Bell Added Here */}
            <div className="w-10 h-10 bg-[#FF877E] text-white flex items-center justify-center rounded-full font-bold shadow-md">
              S
            </div>
          </div>
        </header>

        {/* ===== Dynamic Tab Content ===== */}
        <main className="flex-1 overflow-y-auto bg-[#F9FAFA] p-6 transition-all duration-300">
          {renderContent()}
        </main>
      </div>
    </div>
  );
}
