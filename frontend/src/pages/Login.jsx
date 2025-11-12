import React, { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { useNavigate } from "react-router-dom";
import { auth, db } from "../firebase/firebaseConfig";
import { FaUserCircle } from "react-icons/fa";

const Login = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const userCredential = await signInWithEmailAndPassword(auth, form.email, form.password);
      const user = userCredential.user;

      const userRef = doc(db, "users", user.uid);
      const userSnap = await getDoc(userRef);

      if (userSnap.exists()) {
        const role = userSnap.data().role;

        if (role === "mentor") {
          const mentorRef = doc(db, "mentors", user.uid);
          const mentorSnap = await getDoc(mentorRef);

          if (!mentorSnap.exists()) {
            await setDoc(mentorRef, { userId: user.uid, email: user.email });
            navigate("/mentor/profile");
          } else {
            navigate("/mentor/dashboard");
          }
        } else if (role === "seeker") {
          const seekerRef = doc(db, "seekers", user.uid);
          const seekerSnap = await getDoc(seekerRef);

          if (!seekerSnap.exists()) {
            await setDoc(seekerRef, { userId: user.uid, email: user.email });
            navigate("/seeker/profile");
          } else {
            navigate("/seeker/dashboard");
          }
        } else {
          navigate("/role-select");
        }
      } else {
        setError("User data missing in database. Please register again.");
      }
    } catch (err) {
      console.error(err);
      setError("Invalid email or password");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-[#234646] via-[#2E5E5E] to-[#3A7575] text-white px-6">
      <div className="bg-white/10 backdrop-blur-md p-10 rounded-2xl shadow-xl w-96 text-center">
        <FaUserCircle className="mx-auto text-5xl text-[#EB948C] mb-4" />
        <h1 className="text-3xl font-bold mb-6">Welcome Back</h1>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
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
            className="p-3 rounded-lg bg-white/20 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-[#EB948C]"
          />
          {error && <p className="text-red-400 text-sm">{error}</p>}
          <button
            type="submit"
            disabled={loading}
            className="mt-4 bg-[#FF877E] hover:bg-[#EB948C] text-white font-semibold py-3 rounded-lg transition-all"
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
