// ✅ inside MentorMatch.jsx
import React, { useState, useEffect } from "react";
import { collection, getDocs, addDoc, doc, getDoc } from "firebase/firestore";
import { db } from "../firebase/firebaseConfig";
import { useAuth } from "../context/AuthContext";
import { Briefcase, User } from "lucide-react";

const careerDomains = {
  "Technology & Engineering": [
    "Software Developer",
    "AI Engineer",
    "Data Analyst",
    "Cybersecurity Analyst",
    "Mechanical Engineer",
    "Civil Engineer",
    "UI/UX Designer",
  ],
  "Business, Finance & Management": [
    "Financial Analyst",
    "Business Analyst",
    "Marketing Manager",
    "Accountant",
    "Lawyer",
  ],
  "Humanities, Arts & Media": ["Actor", "Journalist", "UI/UX Designer"],
  "Health & Psychology": ["Doctor", "Psychologist"],
  "Education & Training": ["Teacher"],
};

export default function MentorMatch() {
  const { currentUser } = useAuth();
  const [mentors, setMentors] = useState([]);
  const [filteredMentors, setFilteredMentors] = useState([]);
  const [selectedDomain, setSelectedDomain] = useState("");
  const [selectedCareer, setSelectedCareer] = useState("");
  const [selectedMentor, setSelectedMentor] = useState(null);
  const [requestMessage, setRequestMessage] = useState("");
  const [preferredTime, setPreferredTime] = useState("");
  const [loading, setLoading] = useState(false);

  // ✅ Fetch mentors
  useEffect(() => {
    const fetchMentors = async () => {
      setLoading(true);
      try {
        const snapshot = await getDocs(collection(db, "mentors"));
        const data = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
        setMentors(data);
      } catch (error) {
        console.error("Error fetching mentors:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchMentors();
  }, []);

  // ✅ Filter mentors by selected career
  useEffect(() => {
    if (!selectedCareer) return;
    const filtered = mentors.filter((m) => {
      const expertiseString = m.expertise?.toLowerCase() || "";
      const professionString = m.profession?.toLowerCase() || "";
      const domainString = m.education?.toLowerCase() || "";
      const keyword = selectedCareer.toLowerCase();
      return (
        expertiseString.includes(keyword) ||
        professionString.includes(keyword) ||
        domainString.includes(keyword)
      );
    });
    setFilteredMentors(filtered);
  }, [selectedCareer, mentors]);

  // ✅ Send mentor session request (fixed)
  const sendRequest = async () => {
    if (!currentUser || !selectedMentor)
      return alert("Please login before requesting a session.");

    try {
      // 🧠 Fetch seeker profile to include name, education, and career
      const seekerRef = doc(db, "seekers", currentUser.uid);
      const seekerSnap = await getDoc(seekerRef);
      const seekerData = seekerSnap.exists() ? seekerSnap.data() : {};

      // ✅ Add session document with all required info
      await addDoc(collection(db, "sessions"), {
        seekerId: currentUser.uid,
        seekerEmail: currentUser.email,
        seekerName: seekerData.name || currentUser.displayName || "Anonymous",
        seekerCareer: seekerData.careerGoal || selectedCareer,
        seekerEducation: seekerData.educationLevel || "Not provided",
        mentorId: selectedMentor.id,
        mentorName: selectedMentor.name,
        message: requestMessage,
        preferredTime,
        status: "pending",
        createdAt: new Date(),
      });

      alert("✅ Session request sent successfully!");
      setSelectedMentor(null);
      setRequestMessage("");
      setPreferredTime("");
    } catch (err) {
      console.error("Error sending session request:", err);
      alert("❌ Failed to send session request.");
    }
  };

  // ✅ (UI below remains unchanged)
  return (
    <div className="p-8 bg-gradient-to-br from-[#EAF7F7] to-[#FDFDFD] rounded-2xl shadow-lg min-h-screen">
      <h2 className="text-4xl font-bold text-center text-[#234646] mb-10">
        Find Your <span className="text-[#FF877E]">Mentor</span>
      </h2>

      {/* STEP 1: Select Domain */}
      {!selectedDomain && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {Object.keys(careerDomains).map((domain) => (
            <div
              key={domain}
              onClick={() => setSelectedDomain(domain)}
              className="p-6 bg-white rounded-2xl border shadow-md hover:shadow-xl cursor-pointer transition-all"
            >
              <h3 className="text-2xl font-bold text-[#3A7575] mb-2">
                {domain}
              </h3>
              <p className="text-gray-600">
                Explore mentors who guide in {domain}.
              </p>
            </div>
          ))}
        </div>
      )}

      {/* STEP 2: Select Career */}
      {selectedDomain && !selectedCareer && (
        <div>
          <button
            onClick={() => setSelectedDomain("")}
            className="text-[#3A7575] font-semibold mb-6 hover:underline"
          >
            ← Back to Domains
          </button>
          <h3 className="text-2xl font-bold text-[#234646] mb-6">
            Careers in {selectedDomain}
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {careerDomains[selectedDomain].map((career) => (
              <div
                key={career}
                onClick={() => setSelectedCareer(career)}
                className="p-6 bg-white rounded-2xl border shadow-md hover:shadow-lg cursor-pointer transition"
              >
                <Briefcase className="text-[#FF877E] mb-2" size={26} />
                <h4 className="text-xl font-semibold text-[#3A7575]">
                  {career}
                </h4>
                <p className="text-gray-600 text-sm">
                  Mentors available for {career}.
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* STEP 3: Show Mentors */}
      {selectedCareer && (
        <div>
          <button
            onClick={() => setSelectedCareer("")}
            className="text-[#3A7575] font-semibold mb-6 hover:underline"
          >
            ← Back to Careers
          </button>
          <h3 className="text-2xl font-bold text-[#234646] mb-6">
            Mentors for {selectedCareer}
          </h3>

          {loading ? (
            <p className="text-center text-gray-500">Loading mentors...</p>
          ) : filteredMentors.length === 0 ? (
            <p className="text-center text-gray-500">
              No mentors available for this career yet.
            </p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredMentors.map((mentor) => (
                <div
                  key={mentor.id}
                  className="p-6 bg-white border rounded-2xl shadow-md hover:shadow-lg transition"
                >
                  <div className="flex items-center gap-4 mb-3">
                    <User className="text-[#FF877E]" size={28} />
                    <div>
                      <h3 className="text-xl font-bold text-[#3A7575]">
                        {mentor.name}
                      </h3>
                      <p className="text-gray-700 text-sm">
                        {mentor.profession}
                      </p>
                    </div>
                  </div>

                  <p className="text-gray-600 text-sm mb-2">
                    <strong>Experience:</strong> {mentor.experienceYears} years
                  </p>
                  <p className="text-gray-600 text-sm mb-2">
                    <strong>Education:</strong> {mentor.education}
                  </p>
                  <p className="text-gray-600 text-sm mb-3">
                    <strong>Expertise:</strong> {mentor.expertise}
                  </p>
                  <p className="text-gray-600 text-sm mb-4">
                    {mentor.bio?.slice(0, 120)}...
                  </p>

                  <button
                    onClick={() => setSelectedMentor(mentor)}
                    className="bg-[#FF877E] hover:bg-[#EB948C] text-white font-semibold px-5 py-2.5 rounded-lg shadow-md transition-all"
                  >
                    Request Session
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* ✅ Session Request Modal */}
      {selectedMentor && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
          <div className="bg-white w-full max-w-md rounded-2xl shadow-2xl p-8 relative">
            <button
              onClick={() => setSelectedMentor(null)}
              className="absolute top-3 right-4 text-gray-500 hover:text-gray-800 text-2xl"
            >
              &times;
            </button>
            <h3 className="text-2xl font-bold text-[#234646] mb-4">
              Request Session with {selectedMentor.name}
            </h3>
            <textarea
              placeholder="Write your message/introduction..."
              value={requestMessage}
              onChange={(e) => setRequestMessage(e.target.value)}
              className="w-full border p-3 rounded-lg focus:ring-2 focus:ring-[#3A7575] mb-4"
              rows="3"
            ></textarea>
            <input
              type="datetime-local"
              value={preferredTime}
              onChange={(e) => setPreferredTime(e.target.value)}
              className="w-full border p-3 rounded-lg focus:ring-2 focus:ring-[#3A7575] mb-4"
            />
            <button
              onClick={sendRequest}
              className="bg-[#3A7575] hover:bg-[#2E5E5E] text-white font-semibold py-3 w-full rounded-lg shadow-md transition-all"
            >
              Send Request
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
