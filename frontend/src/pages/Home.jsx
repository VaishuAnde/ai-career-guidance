import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, Compass, Users, Brain } from "lucide-react";

const Home = () => {
  const navigate = useNavigate();

  const handleRegisterClick = () => {
    navigate("/role-select");
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-[#1E4040] via-[#2E5E5E] to-[#3A7575] text-white relative overflow-hidden">
      {/* --- Soft Gradient Glow --- */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(235,148,140,0.25),transparent_70%)] pointer-events-none"></div>

      {/* --- Navbar --- */}
      <header className="flex items-center justify-between px-8 md:px-16 py-6 backdrop-blur-md bg-white/5 sticky top-0 z-30 border-b border-white/10">
        {/* Logo */}
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-[#FF877E] to-[#EB948C] flex items-center justify-center font-bold text-lg shadow-md">
            C
          </div>
          <h1 className="text-2xl font-extrabold tracking-tight">
            Career<span className="text-[#EB948C]">Craft</span>
          </h1>
        </div>

        {/* Navigation */}
        <nav className="hidden md:flex space-x-8 text-sm font-medium">
          {["Features", "About", "Contact"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="relative text-gray-300 hover:text-white transition duration-200 after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-[2px] after:bg-[#EB948C] hover:after:w-full after:transition-all after:duration-300"
            >
              {item}
            </a>
          ))}
        </nav>
      </header>

      {/* --- Hero Section --- */}
      <main className="flex flex-col items-center justify-center flex-1 text-center px-6 relative z-10">
        <h2 className="text-5xl md:text-6xl font-extrabold mb-6 leading-tight drop-shadow-lg">
          Craft Your <span className="text-[#EB948C]">Future</span> with Confidence
        </h2>

        <p className="text-lg md:text-xl text-gray-200 max-w-2xl mb-10 leading-relaxed">
          Personalized career guidance, AI-powered recommendations, and mentorship
          to help you achieve your dreams — all in one place.
        </p>

        {/* CTA Buttons (unchanged) */}
        <div className="flex gap-5 mt-4">
          <Link
            to="/login"
            className="px-8 py-3 bg-[#FF877E] text-white text-lg font-semibold rounded-xl shadow-lg hover:bg-[#EB948C] hover:shadow-[#EB948C]/30 transition duration-300 flex items-center gap-2"
          >
            Login <ArrowRight size={18} className="mt-[1px]" />
          </Link>
          <button
            onClick={handleRegisterClick}
            className="px-8 py-3 border-2 border-white text-white text-lg font-semibold rounded-xl shadow-lg hover:bg-white hover:text-[#234646] transition duration-300"
          >
            Register
          </button>
        </div>
      </main>

      {/* --- Features Section --- */}
      <section
        id="features"
        className="py-20 px-6 md:px-20 bg-[#204F4F]/40 backdrop-blur-sm border-t border-white/10 relative z-10"
      >
        <h3 className="text-3xl md:text-4xl font-bold text-center mb-12">
          Why Choose <span className="text-[#EB948C]">CareerCraft</span>?
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-6xl mx-auto">
          {/* --- Career Exploration --- */}
          <div className="p-6 rounded-2xl bg-white/5 hover:bg-white/10 transition-all shadow-md text-center">
            <div className="flex justify-center mb-4">
              <Compass size={40} className="text-[#EB948C]" />
            </div>
            <h4 className="text-xl font-semibold mb-2">Career Exploration</h4>
            <p className="text-gray-300 text-sm leading-relaxed">
              Discover career paths that match your skills, interests, and goals with
              our intelligent exploration system.
            </p>
          </div>

          {/* --- AI Assessments --- */}
          <div className="p-6 rounded-2xl bg-white/5 hover:bg-white/10 transition-all shadow-md text-center">
            <div className="flex justify-center mb-4">
              <Brain size={40} className="text-[#EB948C]" />
            </div>
            <h4 className="text-xl font-semibold mb-2">AI Assessments</h4>
            <p className="text-gray-300 text-sm leading-relaxed">
              Get personalized insights and recommendations powered by advanced AI
              assessments built to understand you better.
            </p>
          </div>

          {/* --- Mentor Connect --- */}
          <div className="p-6 rounded-2xl bg-white/5 hover:bg-white/10 transition-all shadow-md text-center">
            <div className="flex justify-center mb-4">
              <Users size={40} className="text-[#EB948C]" />
            </div>
            <h4 className="text-xl font-semibold mb-2">Mentor Connect</h4>
            <p className="text-gray-300 text-sm leading-relaxed">
              Connect directly with experienced mentors to receive real-time guidance
              and learn from industry professionals.
            </p>
          </div>
        </div>
      </section>

      {/* --- Footer --- */}
      <footer className="text-center py-8 text-gray-300 text-sm border-t border-white/10">
        © {new Date().getFullYear()} CareerCraft. All rights reserved.
      </footer>
    </div>
  );
};

export default Home;
