import React from "react";
import { useNavigate } from "react-router-dom";
import { FaUserGraduate, FaChalkboardTeacher } from "react-icons/fa";

const RoleSelect = () => {
  const navigate = useNavigate();

  const handleSelect = (role) => {
    // Pass role to Register page
    navigate("/register", { state: { role } });
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-[#234646] via-[#2E5E5E] to-[#3A7575] text-white px-6">
      <h1 className="text-4xl font-bold mb-10 text-center">
        Choose Your Role
      </h1>

      <div className="flex flex-col md:flex-row gap-10 items-center">
        {/* Seeker Card */}
        <div
          role="button"
          tabIndex={0}
          onClick={() => handleSelect("seeker")}
          onKeyDown={(e) => e.key === "Enter" && handleSelect("seeker")}
          className="cursor-pointer bg-white/10 hover:bg-white/20 transition-all transform hover:scale-105 rounded-2xl p-10 text-center shadow-xl w-72 focus:outline-none focus:ring-2 focus:ring-[#EB948C]"
        >
          <FaUserGraduate className="text-6xl mx-auto mb-4 text-[#EB948C]" />
          <h2 className="text-2xl font-semibold mb-2">Career Seeker</h2>
          <p className="text-gray-200 text-sm">
            Discover your best career path and connect with mentors.
          </p>
        </div>

        {/* Mentor Card */}
        <div
          role="button"
          tabIndex={0}
          onClick={() => handleSelect("mentor")}
          onKeyDown={(e) => e.key === "Enter" && handleSelect("mentor")}
          className="cursor-pointer bg-white/10 hover:bg-white/20 transition-all transform hover:scale-105 rounded-2xl p-10 text-center shadow-xl w-72 focus:outline-none focus:ring-2 focus:ring-[#EB948C]"
        >
          <FaChalkboardTeacher className="text-6xl mx-auto mb-4 text-[#EB948C]" />
          <h2 className="text-2xl font-semibold mb-2">Mentor</h2>
          <p className="text-gray-200 text-sm">
            Guide students and help them shape their career journey.
          </p>
        </div>
      </div>
    </div>
  );
};

export default RoleSelect;
