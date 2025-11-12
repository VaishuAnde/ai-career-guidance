import React, { useState } from "react";
import axios from "axios";
import { Loader2, BrainCircuit, TrendingUp } from "lucide-react";

export default function Assessment() {
  const [formData, setFormData] = useState({
    education: "",
    stream: "",
    interests: "",
    skills: "",
    strengths: "",
  });

  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [activeModal, setActiveModal] = useState(null);
  const [selectedCareer, setSelectedCareer] = useState(null);

  const API_URL = "http://127.0.0.1:8000";

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setResults(null);

    try {
      const res = await axios.post(`${API_URL}/predict`, formData);
      if (res.status === 200) setResults(res.data);
      else setError("Unexpected server response. Please try again.");
    } catch (err) {
      console.error("❌ Backend error:", err);
      setError("Something went wrong while fetching recommendations!");
    } finally {
      setLoading(false);
    }
  };

  const openModal = (type, career) => {
    setActiveModal(type);
    setSelectedCareer(career);
  };

  const closeModal = () => {
    setActiveModal(null);
    setSelectedCareer(null);
  };

  return (
    <div className="p-6 bg-white rounded-2xl shadow-lg">
      <h2 className="text-3xl font-bold text-[#234646] flex items-center gap-3 mb-6">
        <BrainCircuit className="text-[#FF877E]" size={32} />
        Career Assessment
      </h2>

      {/* ===== Form ===== */}
      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 md:grid-cols-2 gap-6"
      >
        {["education", "stream", "interests", "skills"].map((field) => (
          <div key={field}>
            <label className="block text-[#234646] font-semibold mb-2 capitalize">
              {field}
            </label>
            <input
              type="text"
              name={field}
              value={formData[field]}
              onChange={handleChange}
              placeholder={`Enter your ${field}`}
              className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-[#3A7575] focus:outline-none"
            />
          </div>
        ))}

        <div className="md:col-span-2">
          <label className="block text-[#234646] font-semibold mb-2">
            Strengths
          </label>
          <textarea
            name="strengths"
            value={formData.strengths}
            onChange={handleChange}
            placeholder="e.g. Logical Thinking, Problem Solving"
            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-[#3A7575] focus:outline-none"
            rows={3}
          ></textarea>
        </div>

        <div className="md:col-span-2 flex justify-center">
          <button
            type="submit"
            disabled={loading}
            className="bg-[#FF877E] hover:bg-[#EB948C] text-white font-semibold py-3 px-6 rounded-lg shadow-md transition flex items-center gap-2"
          >
            {loading ? (
              <>
                <Loader2 className="animate-spin" size={20} /> Analyzing...
              </>
            ) : (
              "Get Career Recommendations"
            )}
          </button>
        </div>
      </form>

      {error && (
        <p className="text-red-600 text-center mt-4 font-medium">{error}</p>
      )}

      {/* ===== Results Section ===== */}
      {results && (
        <div className="mt-10">
          <h3 className="text-2xl font-bold text-[#234646] mb-4 text-center">
            Your Top Career Recommendations
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {results.recommendations.map((career, index) => (
              <div
                key={index}
                className="p-5 border rounded-xl shadow-sm hover:shadow-lg transition bg-[#F9FAFA]"
              >
                <h4 className="text-xl font-bold text-[#3A7575] mb-2 flex items-center gap-2">
                  <TrendingUp size={20} className="text-[#FF877E]" />
                  {career.career}
                </h4>
                <p className="text-gray-700 mb-2 font-medium">
                  Match: {career.match}%
                </p>

                <div className="flex flex-wrap gap-2 mt-3">
                  <button
                    onClick={() => openModal("overview", career)}
                    className="px-3 py-2 text-sm bg-[#3A7575] hover:bg-[#2E5E5E] text-white rounded-lg"
                  >
                    Career Overview
                  </button>
                  <button
                    onClick={() => openModal("skills", career)}
                    className="px-3 py-2 text-sm bg-[#EB948C] hover:bg-[#FF877E] text-white rounded-lg"
                  >
                    Skill Gap Analyzer
                  </button>
                  <button
                    onClick={() => openModal("roadmap", career)}
                    className="px-3 py-2 text-sm bg-[#234646] hover:bg-[#3A7575] text-white rounded-lg"
                  >
                    Roadmap
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ===== Modal Popup ===== */}
      {activeModal && selectedCareer && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
          <div className="bg-white w-full max-w-3xl rounded-2xl shadow-2xl p-8 relative overflow-y-auto max-h-[90vh]">
            <button
              onClick={closeModal}
              className="absolute top-3 right-4 text-gray-500 hover:text-gray-800 text-2xl"
            >
              &times;
            </button>

            {/* === Overview Modal === */}
            {activeModal === "overview" && (
              <div>
                <h2 className="text-2xl font-bold text-[#234646] mb-4">
                  {selectedCareer.career} — Overview
                </h2>

                <p className="text-gray-700 mb-4 leading-relaxed">
                  {selectedCareer.overview}
                </p>

                <ul className="list-disc ml-6 text-gray-600 space-y-2">
                  <li>
                    <strong>Job Responsibilities:</strong>{" "}
                    {Array.isArray(selectedCareer.responsibilities)
                      ? selectedCareer.responsibilities.join(" ")
                      : selectedCareer.responsibilities ||
                        "Responsibilities data unavailable."}
                  </li>
                  <li>
                    <strong>Education Requirements:</strong>{" "}
                    {selectedCareer.education_requirements ||
                      "Education details not available."}
                  </li>
                  <li>
                    <strong>Salary & Benefits:</strong>{" "}
                    {selectedCareer.salary_benefits ||
                      "Salary information not available."}
                  </li>
                  <li>
                    <strong>Growth Opportunities:</strong>{" "}
                    {selectedCareer.growth_opportunities ||
                      "Growth information not available."}
                  </li>
                  <li>
                    <strong>Industry Culture:</strong>{" "}
                    {selectedCareer.industry_culture ||
                      "Industry culture data unavailable."}
                  </li>
                </ul>
              </div>
            )}

            {/* === Skills Modal === */}
            {activeModal === "skills" && (
              <div>
                <h2 className="text-2xl font-bold text-[#234646] mb-4">
                  {selectedCareer.career} — Skill Gap Analyzer
                </h2>
                <p className="text-gray-700 mb-4">
                  To excel as a{" "}
                  <strong>{selectedCareer.career}</strong>, strengthen these key
                  skills:
                </p>
                <div className="flex flex-wrap gap-2">
                  {selectedCareer.skills?.map((skill, i) => (
                    <span
                      key={i}
                      className="bg-[#EAF3F3] text-[#234646] px-3 py-1 rounded-full text-sm font-medium"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* === Roadmap Modal === */}
            {activeModal === "roadmap" && (
              <div>
                <h2 className="text-2xl font-bold text-[#234646] mb-6">
                  {selectedCareer.career} — Learning Roadmap
                </h2>
                <div className="space-y-4">
                  {Object.entries(selectedCareer.roadmap || {}).map(
                    ([stage, items], i) => (
                      <div
                        key={i}
                        className="p-4 rounded-xl border bg-gradient-to-r from-[#EAF7F7] to-[#F7FCFC]"
                      >
                        <h3 className="font-semibold text-[#3A7575] mb-2">
                          {stage}
                        </h3>
                        <div className="flex flex-wrap gap-2">
                          {items.map((topic, j) => (
                            <span
                              key={j}
                              className="bg-white border border-[#CDE6E6] text-[#234646] px-3 py-1 rounded-full text-sm"
                            >
                              {topic}
                            </span>
                          ))}
                        </div>
                      </div>
                    )
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
