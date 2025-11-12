import React, { useState } from "react";
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { setDoc, doc } from "firebase/firestore";
import { useLocation, useNavigate } from "react-router-dom";
import { auth, db } from "../firebase/firebaseConfig";
import { FaUserPlus } from "react-icons/fa";

const Register = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const role = location.state?.role || "seeker"; // default role if none selected

  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      // ✅ Create Firebase Auth User
      const { user } = await createUserWithEmailAndPassword(auth, form.email, form.password);
      await updateProfile(user, { displayName: form.name });

      // ✅ Store common user info
      await setDoc(doc(db, "users", user.uid), {
        name: form.name,
        email: form.email,
        role,
        createdAt: new Date(),
      });

      // ✅ Create role-specific document (for easy login navigation)
      if (role === "seeker") {
        await setDoc(doc(db, "seekers", user.uid), {
          userId: user.uid,
          email: form.email,
          name: form.name,
          role,
          profileCompleted: false,
        });
      } else if (role === "mentor") {
        await setDoc(doc(db, "mentors", user.uid), {
          userId: user.uid,
          email: form.email,
          name: form.name,
          role,
          profileCompleted: false,
        });
      }

      // ✅ Navigate directly to their setup page
      if (role === "seeker") {
        navigate("/seeker/profile");
      } else {
        navigate("/mentor/profile");
      }
    } catch (err) {
      console.error("Registration Error:", err);
      setError(err.message.includes("email") ? "Email already in use!" : "Something went wrong!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-[#234646] via-[#2E5E5E] to-[#3A7575] text-white px-6">
      <div className="bg-white/10 backdrop-blur-md p-10 rounded-2xl shadow-xl w-96 text-center">
        <FaUserPlus className="mx-auto text-5xl text-[#EB948C] mb-4" />
        <h1 className="text-3xl font-bold mb-4 capitalize">
          Register as {role}
        </h1>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            onChange={handleChange}
            required
            className="p-3 rounded-lg bg-white/20 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-[#EB948C]"
          />
          <input
            type="email"
            name="email"
            placeholder="Email"
            onChange={handleChange}
            required
            className="p-3 rounded-lg bg-white/20 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-[#EB948C]"
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            onChange={handleChange}
            required
            minLength={6}
            className="p-3 rounded-lg bg-white/20 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-[#EB948C]"
          />

          {error && <p className="text-red-400 text-sm">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="mt-4 bg-[#FF877E] hover:bg-[#EB948C] text-white font-semibold py-3 rounded-lg transition-all"
          >
            {loading ? "Registering..." : "Sign Up"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Register;
