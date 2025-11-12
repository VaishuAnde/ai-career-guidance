import React, { useState } from "react";
import { db, auth } from "../firebase/firebaseConfig";
import { doc, setDoc } from "firebase/firestore";
import { useNavigate } from "react-router-dom";
import { FaChalkboardTeacher } from "react-icons/fa";

const MentorProfileSetup = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    expertise: "",
    experienceYears: "",
    education: "",
    profession: "",
    bio: "",
    linkedin: "",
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
      await setDoc(doc(db, "mentors", uid), {
        ...form,
        mentorId: uid,
        email: auth.currentUser.email,
        name: auth.currentUser.displayName,
        role: "mentor",
        profileCompleted: true,
        createdAt: new Date(),
      });

      alert("✅ Mentor profile saved successfully!");
      navigate("/mentor/dashboard");
    } catch (err) {
      console.error("Error saving mentor profile:", err);
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-[#234646] via-[#2E5E5E] to-[#3A7575] text-white px-6">
      <div className="bg-white/10 backdrop-blur-md p-10 rounded-2xl shadow-lg w-full max-w-lg">
        <div className="text-center mb-6">
          <FaChalkboardTeacher className="text-5xl text-[#EB948C] mx-auto mb-3" />
          <h1 className="text-3xl font-bold mb-2">Mentor Profile Setup</h1>
          <p className="text-gray-300 text-sm">
            Share your expertise and background to connect with learners.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          {/* Expertise */}
          <input
            type="text"
            name="expertise"
            placeholder="Expertise (e.g., AI, Marketing, Design)"
            onChange={handleChange}
            value={form.expertise}
            required
            className="p-3 rounded-lg bg-white/20 text-white placeholder-gray-300 focus:ring-2 focus:ring-[#EB948C] focus:outline-none"
          />

          {/* Experience Years */}
          <input
            type="number"
            name="experienceYears"
            placeholder="Years of Experience"
            onChange={handleChange}
            value={form.experienceYears}
            required
            min="0"
            className="p-3 rounded-lg bg-white/20 text-white placeholder-gray-300 focus:ring-2 focus:ring-[#EB948C] focus:outline-none"
          />

          {/* Education */}
          <input
            type="text"
            name="education"
            placeholder="Highest Qualification (e.g., M.Tech, MBA)"
            onChange={handleChange}
            value={form.education}
            required
            className="p-3 rounded-lg bg-white/20 text-white placeholder-gray-300 focus:ring-2 focus:ring-[#EB948C] focus:outline-none"
          />

          {/* Profession */}
          <input
            type="text"
            name="profession"
            placeholder="Current Role / Company (e.g., Software Engineer @ Google)"
            onChange={handleChange}
            value={form.profession}
            required
            className="p-3 rounded-lg bg-white/20 text-white placeholder-gray-300 focus:ring-2 focus:ring-[#EB948C] focus:outline-none"
          />

          {/* Bio */}
          <textarea
            name="bio"
            placeholder="Brief bio or mentoring interests..."
            rows="3"
            onChange={handleChange}
            value={form.bio}
            required
            className="p-3 rounded-lg bg-white/20 text-white placeholder-gray-300 focus:ring-2 focus:ring-[#EB948C] focus:outline-none resize-none"
          />

          {/* LinkedIn (optional) */}
          <input
            type="url"
            name="linkedin"
            placeholder="LinkedIn Profile URL (optional)"
            onChange={handleChange}
            value={form.linkedin}
            className="p-3 rounded-lg bg-white/20 text-white placeholder-gray-300 focus:ring-2 focus:ring-[#EB948C] focus:outline-none"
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

export default MentorProfileSetup;
