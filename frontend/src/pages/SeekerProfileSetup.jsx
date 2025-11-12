import React, { useState } from "react";
import { db, auth } from "../firebase/firebaseConfig";
import { doc, setDoc } from "firebase/firestore";
import { useNavigate } from "react-router-dom";
import { FaUserGraduate } from "react-icons/fa";

const SeekerProfileSetup = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    educationLevel: "",
    interests: "",
    skills: "",
    careerGoal: "",
    location: "",
    about: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const uid = auth.currentUser?.uid;
    if (!uid) {
      setError("User not authenticated. Please log in again.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      await setDoc(doc(db, "seekers", uid), {
        ...form,
        seekerId: uid,
        email: auth.currentUser.email,
        name: auth.currentUser.displayName,
        role: "seeker",
        profileCompleted: true,
        createdAt: new Date(),
      });

      alert("✅ Profile saved successfully!");
      navigate("/seeker/dashboard");
    } catch (err) {
      console.error("Error saving profile:", err);
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-[#234646] via-[#2E5E5E] to-[#3A7575] text-white px-6">
      <div className="bg-white/10 backdrop-blur-md p-10 rounded-2xl shadow-lg w-full max-w-lg">
        <div className="text-center mb-6">
          <FaUserGraduate className="text-5xl text-[#EB948C] mx-auto mb-3" />
          <h1 className="text-3xl font-bold mb-2">Career Seeker Profile</h1>
          <p className="text-gray-300 text-sm">
            Fill in your details to personalize your dashboard and recommendations.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          {/* Education Level */}
          <input
            type="text"
            name="educationLevel"
            placeholder="Education Level (e.g., B.Tech, 12th Grade)"
            onChange={handleChange}
            value={form.educationLevel}
            required
            className="p-3 rounded-lg bg-white/20 text-white placeholder-gray-300 focus:ring-2 focus:ring-[#EB948C] focus:outline-none"
          />

          {/* Interests */}
          <input
            type="text"
            name="interests"
            placeholder="Interests (comma-separated)"
            onChange={handleChange}
            value={form.interests}
            required
            className="p-3 rounded-lg bg-white/20 text-white placeholder-gray-300 focus:ring-2 focus:ring-[#EB948C] focus:outline-none"
          />

          {/* Skills */}
          <input
            type="text"
            name="skills"
            placeholder="Skills (comma-separated)"
            onChange={handleChange}
            value={form.skills}
            required
            className="p-3 rounded-lg bg-white/20 text-white placeholder-gray-300 focus:ring-2 focus:ring-[#EB948C] focus:outline-none"
          />

          {/* Career Goal */}
          <input
            type="text"
            name="careerGoal"
            placeholder="Career Goal (e.g., AI Engineer, Data Scientist)"
            onChange={handleChange}
            value={form.careerGoal}
            required
            className="p-3 rounded-lg bg-white/20 text-white placeholder-gray-300 focus:ring-2 focus:ring-[#EB948C] focus:outline-none"
          />

          {/* Location */}
          <input
            type="text"
            name="location"
            placeholder="Location (optional)"
            onChange={handleChange}
            value={form.location}
            className="p-3 rounded-lg bg-white/20 text-white placeholder-gray-300 focus:ring-2 focus:ring-[#EB948C] focus:outline-none"
          />

          {/* About */}
          <textarea
            name="about"
            placeholder="Tell us about yourself..."
            rows="3"
            onChange={handleChange}
            value={form.about}
            className="p-3 rounded-lg bg-white/20 text-white placeholder-gray-300 focus:ring-2 focus:ring-[#EB948C] focus:outline-none resize-none"
          />

          {error && <p className="text-red-400 text-sm text-center">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="mt-2 bg-[#FF877E] hover:bg-[#EB948C] text-white font-semibold py-3 rounded-lg transition-all"
          >
            {loading ? "Saving..." : "Save Profile"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default SeekerProfileSetup;
