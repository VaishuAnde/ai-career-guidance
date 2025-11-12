// src/pages/DashboardMentor.jsx
import React, { useEffect, useState } from "react";
import { db, auth } from "../firebase/firebaseConfig";
import {
  collection,
  query,
  where,
  getDocs,
  updateDoc,
  doc,
  addDoc,
  serverTimestamp,
} from "firebase/firestore";
import {
  Loader2,
  CalendarDays,
  User,
  Check,
  X,
  Clock,
  LogOut,
} from "lucide-react";
import { signOut } from "firebase/auth";
import { useNavigate } from "react-router-dom";

export default function DashboardMentor() {
  const [requests, setRequests] = useState([]);
  const [upcoming, setUpcoming] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const mentorId = auth.currentUser?.uid;
  const mentorName = auth.currentUser?.displayName || "Mentor";

  // 🧭 Fetch mentor sessions
  useEffect(() => {
    const fetchSessions = async () => {
      try {
        const q = query(collection(db, "sessions"), where("mentorId", "==", mentorId));
        const querySnapshot = await getDocs(q);
        const sessions = querySnapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));

        setRequests(sessions.filter((s) => s.status === "pending"));
        setUpcoming(sessions.filter((s) => s.status === "accepted"));
      } catch (err) {
        console.error("❌ Error fetching sessions:", err);
      } finally {
        setLoading(false);
      }
    };

    if (mentorId) fetchSessions();
  }, [mentorId]);

  // 🟢 Accept session
  const handleAccept = async (session) => {
    try {
      await updateDoc(doc(db, "sessions", session.id), { status: "accepted" });

      await addDoc(collection(db, "notifications"), {
        type: "session_update",
        seekerId: session.seekerId,
        message: `✅ Your session request with ${mentorName} has been accepted.`,
        timestamp: serverTimestamp(),
        read: false,
      });

      alert("✅ Session accepted and seeker notified!");
      setRequests((prev) => prev.filter((s) => s.id !== session.id));
      setUpcoming((prev) => [...prev, { ...session, status: "accepted" }]);
    } catch (err) {
      console.error("Error accepting session:", err);
    }
  };

  // 🔴 Decline session
  const handleDecline = async (session) => {
    try {
      await updateDoc(doc(db, "sessions", session.id), { status: "declined" });

      await addDoc(collection(db, "notifications"), {
        type: "session_update",
        seekerId: session.seekerId,
        message: `❌ ${mentorName} has declined your session request.`,
        timestamp: serverTimestamp(),
        read: false,
      });

      alert("❌ Session declined and seeker notified.");
      setRequests((prev) => prev.filter((s) => s.id !== session.id));
    } catch (err) {
      console.error("Error declining session:", err);
    }
  };

  // ✏️ Suggest another time
  const handleSuggestTime = async (session) => {
    const newTime = prompt("Enter a new suggested time (e.g. 5 PM, Friday):");
    if (newTime) {
      try {
        await updateDoc(doc(db, "sessions", session.id), {
          suggestedTime: newTime,
          status: "rescheduled",
        });

        await addDoc(collection(db, "notifications"), {
          type: "session_update",
          seekerId: session.seekerId,
          message: `🕒 ${mentorName} has suggested a new session time: ${newTime}.`,
          timestamp: serverTimestamp(),
          read: false,
        });

        alert("🕒 Suggested time sent and seeker notified!");
        setRequests((prev) => prev.filter((s) => s.id !== session.id));
      } catch (err) {
        console.error("Error suggesting time:", err);
      }
    }
  };

  // 🚪 Logout Function
  const handleLogout = async () => {
    try {
      await signOut(auth);
      alert("👋 Logged out successfully!");
      navigate("/login"); // Redirect to your login page
    } catch (error) {
      console.error("Logout Error:", error);
      alert("⚠️ Failed to log out. Try again.");
    }
  };

  if (loading) {
    return (
      <div className="text-center mt-20 text-[#3A7575]">
        <Loader2 className="animate-spin mx-auto mb-2" size={28} />
        Loading mentor dashboard...
      </div>
    );
  }

  return (
    <div className="min-h-screen p-8 bg-gradient-to-br from-[#F9FAFA] to-[#E0EDED]">
      {/* Header Section */}
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-4xl font-bold text-[#234646]">
          🎓 Mentor Dashboard
        </h1>
        <button
          onClick={handleLogout}
          className="flex items-center gap-2 bg-[#FF877E] hover:bg-[#EB948C] text-white font-semibold px-4 py-2 rounded-lg shadow-md transition"
        >
          <LogOut size={18} />
          Logout
        </button>
      </div>

      {/* New Requests */}
      <section className="mb-10">
        <h2 className="text-2xl font-semibold text-[#3A7575] mb-4">
          📩 New Requests
        </h2>
        {requests.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {requests.map((req) => (
              <div key={req.id} className="bg-white p-6 rounded-xl shadow-md border">
                <div className="flex items-center gap-3 mb-3">
                  <User className="text-[#FF877E]" size={24} />
                  <h3 className="text-xl font-bold text-[#234646]">
                    {req.seekerName}
                  </h3>
                </div>
                <p className="text-gray-700 mb-1">
                  <strong>Career:</strong> {req.seekerCareer}
                </p>
                <p className="text-gray-700 mb-1">
                  <strong>Education:</strong> {req.seekerEducation}
                </p>
                <p className="text-gray-700 italic mb-3">
                  "{req.message || "No message provided."}"
                </p>

                <div className="flex justify-between mt-4">
                  <button
                    onClick={() => handleAccept(req)}
                    className="bg-[#3A7575] hover:bg-[#2E5E5E] text-white px-4 py-2 rounded-lg flex items-center gap-2"
                  >
                    <Check size={18} /> Accept
                  </button>
                  <button
                    onClick={() => handleDecline(req)}
                    className="bg-[#FF877E] hover:bg-[#EB948C] text-white px-4 py-2 rounded-lg flex items-center gap-2"
                  >
                    <X size={18} /> Decline
                  </button>
                  <button
                    onClick={() => handleSuggestTime(req)}
                    className="bg-[#234646] hover:bg-[#1E3838] text-white px-4 py-2 rounded-lg flex items-center gap-2"
                  >
                    <Clock size={18} /> Suggest Time
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-500">No new requests.</p>
        )}
      </section>

      {/* Upcoming Sessions */}
      <section>
        <h2 className="text-2xl font-semibold text-[#3A7575] mb-4">
          🗓️ Upcoming Sessions
        </h2>
        {upcoming.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {upcoming.map((session) => (
              <div key={session.id} className="bg-white p-6 rounded-xl shadow-md border">
                <div className="flex items-center gap-3 mb-3">
                  <CalendarDays className="text-[#FF877E]" size={22} />
                  <h3 className="text-lg font-semibold text-[#234646]">
                    {session.seekerName}
                  </h3>
                </div>
                <p className="text-gray-700 mb-1">
                  <strong>Career:</strong> {session.seekerCareer}
                </p>
                <p className="text-gray-700 mb-1">
                  <strong>Scheduled Time:</strong>{" "}
                  {session.suggestedTime || "To be decided"}
                </p>
                <p className="text-gray-600 italic">
                  “{session.message || "No message provided."}”
                </p>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-500">No upcoming sessions yet.</p>
        )}
      </section>
    </div>
  );
}
