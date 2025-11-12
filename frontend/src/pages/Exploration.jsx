import React, { useState } from "react";
import {
  Briefcase,
  Brain,
  Palette,
  Heart,
  BookOpen,
  ChevronLeft,
} from "lucide-react";

// ======================= DOMAIN DATA =======================
const domains = [
  {
    id: "tech",
    title: "Technology & Engineering",
    icon: <Brain className="text-[#FF877E]" size={48} />,
    description:
      "Build, innovate, and solve complex technical challenges that shape the modern world.",
    careers: [
      "Software Developer",
      "AI Engineer",
      "Data Analyst",
      "Cybersecurity Analyst",
      "Mechanical Engineer",
      "Civil Engineer",
      "UI/UX Designer",
    ],
  },
  {
    id: "business",
    title: "Business, Finance & Management",
    icon: <Briefcase className="text-[#FF877E]" size={48} />,
    description:
      "Lead, strategize, and analyze the future of organizations in a global marketplace.",
    careers: [
      "Financial Analyst",
      "Business Analyst",
      "Marketing Manager",
      "Accountant",
      "Lawyer",
    ],
  },
  {
    id: "arts",
    title: "Humanities, Arts & Media",
    icon: <Palette className="text-[#FF877E]" size={48} />,
    description:
      "Shape ideas, culture, and stories through creativity, design, and communication.",
    careers: ["Actor", "Journalist", "UI/UX Designer"],
  },
  {
    id: "health",
    title: "Health & Psychology",
    icon: <Heart className="text-[#FF877E]" size={48} />,
    description:
      "Promote wellness and make a difference in people's lives through healthcare and research.",
    careers: ["Doctor", "Psychologist"],
  },
  {
    id: "education",
    title: "Education & Training",
    icon: <BookOpen className="text-[#FF877E]" size={48} />,
    description:
      "Inspire, guide, and empower the next generation through knowledge and mentorship.",
    careers: ["Teacher"],
  },
];

// ======================= CAREER DETAILS =======================
const careerDetails = {
  "Software Developer": {
    overview:
      "Software developers design, code, test, and maintain applications that power businesses and products worldwide.",
    responsibilities: [
      "Write clean, efficient, and scalable code.",
      "Collaborate with designers and product teams to develop features.",
      "Test, debug, and optimize applications.",
      "Maintain version control and documentation.",
    ],
    education:
      "Bachelor’s degree in Computer Science, IT, or related field. Certifications in frameworks add value.",
    salary: "₹5–15 LPA depending on experience and organization.",
    growth:
      "High — can progress to Software Architect, Tech Lead, or Product Manager roles.",
    culture: "Agile, collaborative, and innovation-driven work environments.",
  },
  "AI Engineer": {
    overview:
      "AI Engineers create and deploy intelligent systems that automate and enhance decision-making.",
    responsibilities: [
      "Develop and train machine learning models.",
      "Work with large datasets and optimize algorithms.",
      "Research emerging AI trends and frameworks.",
    ],
    education:
      "Bachelor’s/Master’s in AI, Data Science, or Computer Science. Strong math and programming foundation needed.",
    salary: "₹8–25 LPA — higher for deep learning experts.",
    growth:
      "Exceptional — demand rising in automation, robotics, and data industries.",
    culture: "Innovative, research-driven, and interdisciplinary.",
  },
  "Data Analyst": {
    overview:
      "Data Analysts interpret large datasets to help organizations make data-driven decisions.",
    responsibilities: [
      "Collect, clean, and visualize data.",
      "Build dashboards using Excel, Power BI, or Tableau.",
      "Identify patterns and insights from data.",
    ],
    education:
      "Bachelor’s in Statistics, Mathematics, or Data Science. Certifications like Google Data Analytics help.",
    salary: "₹4–10 LPA depending on domain.",
    growth: "Strong — can move into Data Scientist or BI Analyst roles.",
    culture: "Analytical, structured, and insight-focused.",
  },
  "Cybersecurity Analyst": {
    overview:
      "Cybersecurity Analysts protect systems and data from unauthorized access and digital threats.",
    responsibilities: [
      "Monitor systems for suspicious activity.",
      "Perform security audits and penetration testing.",
      "Respond to security incidents promptly.",
    ],
    education:
      "Bachelor’s in Computer Science or Cybersecurity. CEH or CISSP certifications add value.",
    salary: "₹6–20 LPA depending on role and expertise.",
    growth:
      "Excellent — increasing need for skilled professionals in digital security.",
    culture: "Vigilant, responsible, and high-stakes environment.",
  },
  "Mechanical Engineer": {
    overview:
      "Mechanical Engineers design and optimize machines, engines, and manufacturing systems.",
    responsibilities: [
      "Design mechanical systems and prototypes.",
      "Analyze test data to improve performance.",
      "Collaborate with production teams.",
    ],
    education:
      "Bachelor’s in Mechanical Engineering; CAD and manufacturing tools proficiency required.",
    salary: "₹4–12 LPA based on industry.",
    growth:
      "Steady — opportunities in design, manufacturing, and R&D sectors.",
    culture: "Practical, teamwork-driven, and process-focused.",
  },
  "Civil Engineer": {
    overview:
      "Civil Engineers design, plan, and oversee construction of infrastructure like bridges, roads, and buildings.",
    responsibilities: [
      "Plan and execute construction projects.",
      "Ensure safety and compliance with codes.",
      "Estimate materials and costs.",
    ],
    education: "Bachelor’s in Civil Engineering; structural design knowledge preferred.",
    salary: "₹3.5–10 LPA depending on experience.",
    growth:
      "Consistent — demand in public and private infrastructure development.",
    culture: "Project-oriented, field-intensive, and deadline-driven.",
  },
  "UI/UX Designer": {
    overview:
      "UI/UX Designers create user-friendly digital experiences combining design and functionality.",
    responsibilities: [
      "Create wireframes and high-fidelity prototypes.",
      "Conduct user research and testing.",
      "Collaborate with developers for final implementation.",
    ],
    education:
      "Degree in Design, HCI, or related field. Proficiency in Figma or Adobe XD is essential.",
    salary: "₹5–15 LPA depending on project scope.",
    growth:
      "High — digital transformation driving demand across industries.",
    culture: "Creative, user-centered, and collaborative.",
  },
  "Financial Analyst": {
    overview:
      "Financial Analysts evaluate data and trends to support investment and strategic business decisions.",
    responsibilities: [
      "Analyze financial statements and trends.",
      "Forecast growth and prepare valuation reports.",
      "Advise on investment opportunities.",
    ],
    education:
      "Bachelor’s in Finance or Accounting. CFA/CPA certification adds weight.",
    salary: "₹6–18 LPA depending on firm.",
    growth: "Strong — path to portfolio manager or CFO roles.",
    culture: "Structured, analytical, and performance-driven.",
  },
  "Business Analyst": {
    overview:
      "Business Analysts connect technology with business goals to improve efficiency and outcomes.",
    responsibilities: [
      "Document requirements and workflows.",
      "Identify gaps and propose solutions.",
      "Collaborate with technical and management teams.",
    ],
    education: "Bachelor’s in Business or IT. CBAP certification preferred.",
    salary: "₹5–15 LPA based on organization scale.",
    growth:
      "Excellent — stepping stone to product or project management.",
    culture: "Consultative, team-oriented, and strategic.",
  },
  "Marketing Manager": {
    overview:
      "Marketing Managers design and execute campaigns to attract and retain customers.",
    responsibilities: [
      "Develop marketing strategies and campaigns.",
      "Analyze metrics and consumer behavior.",
      "Manage digital and traditional media advertising.",
    ],
    education:
      "Bachelor’s or MBA in Marketing or Communications.",
    salary: "₹7–20 LPA depending on industry and role.",
    growth: "High — transition to senior brand leadership roles.",
    culture: "Creative, fast-paced, and results-oriented.",
  },
  "Accountant": {
    overview:
      "Accountants manage and report financial data for compliance and decision-making.",
    responsibilities: [
      "Maintain financial records and ledgers.",
      "Handle tax filings and audits.",
      "Ensure regulatory compliance.",
    ],
    education: "Bachelor’s in Commerce or Accounting. CA preferred.",
    salary: "₹4–12 LPA depending on organization.",
    growth: "Stable — core role in all industries.",
    culture: "Detail-oriented, formal, and deadline-driven.",
  },
  "Lawyer": {
    overview:
      "Lawyers provide legal advice, represent clients, and uphold justice in various domains.",
    responsibilities: [
      "Interpret and apply laws to real-world cases.",
      "Prepare legal documents and contracts.",
      "Represent clients in court.",
    ],
    education: "LLB degree; LLM adds specialization benefits.",
    salary: "₹6–25 LPA based on expertise.",
    growth: "High — strong demand in corporate and litigation fields.",
    culture: "Analytical, ethical, and argument-driven.",
  },
  "Actor": {
    overview:
      "Actors bring scripts to life through performances in theatre, television, and film.",
    responsibilities: [
      "Rehearse and perform roles convincingly.",
      "Collaborate with directors and cast members.",
      "Adapt to diverse roles and genres.",
    ],
    education: "Formal training in performing arts beneficial but not mandatory.",
    salary: "₹2 LPA to crores — highly variable.",
    growth: "Unpredictable but potentially exponential.",
    culture: "Creative, competitive, and expressive.",
  },
  "Journalist": {
    overview:
      "Journalists investigate and report stories that inform the public and shape opinions.",
    responsibilities: [
      "Research and write accurate news reports.",
      "Conduct interviews and verify facts.",
      "Meet tight deadlines for publishing.",
    ],
    education: "Bachelor’s in Journalism or Mass Communication.",
    salary: "₹3–10 LPA based on media house.",
    growth: "Steady — move to editorial or anchor positions.",
    culture: "Deadline-driven and truth-oriented.",
  },
  "Doctor": {
    overview:
      "Doctors diagnose, treat, and manage illnesses to improve health and save lives.",
    responsibilities: [
      "Diagnose and prescribe treatments.",
      "Perform medical examinations and surgeries.",
      "Educate patients on prevention.",
    ],
    education: "MBBS with specialization (MD/MS) for advanced practice.",
    salary: "₹8–30 LPA depending on specialization.",
    growth: "Excellent — continuous demand globally.",
    culture: "High-responsibility, empathetic, and service-focused.",
  },
  "Psychologist": {
    overview:
      "Psychologists study human behavior and provide therapeutic support to improve mental health.",
    responsibilities: [
      "Conduct counseling and therapy sessions.",
      "Research behavioral patterns.",
      "Develop personalized intervention plans.",
    ],
    education: "Bachelor’s/Master’s in Psychology; license required for practice.",
    salary: "₹4–15 LPA depending on specialization.",
    growth: "Strong — rising awareness of mental health needs.",
    culture: "Empathetic, research-based, and people-focused.",
  },
  "Teacher": {
    overview:
      "Teachers educate, mentor, and inspire students in academic and personal growth.",
    responsibilities: [
      "Prepare lesson plans and assessments.",
      "Monitor student progress.",
      "Encourage curiosity and learning.",
    ],
    education: "Bachelor’s in Education or relevant subject with B.Ed.",
    salary: "₹3–10 LPA based on institution.",
    growth:
      "Steady — move into academic leadership or training roles.",
    culture: "Supportive, disciplined, and student-centered.",
  },
};

// ======================= MAIN COMPONENT =======================
export default function Exploration() {
  const [selectedDomain, setSelectedDomain] = useState(null);
  const [selectedCareer, setSelectedCareer] = useState(null);

  return (
    <div className="p-10 bg-gradient-to-br from-[#EAF7F7] to-[#FDFDFD] rounded-2xl shadow-lg min-h-screen">
      {/* ===================== DOMAIN GRID ===================== */}
      {!selectedDomain && (
        <>
          <h2 className="text-4xl font-bold text-center text-[#234646] mb-10">
            Explore <span className="text-[#FF877E]">Careers</span> by Domain
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {domains.map((domain) => (
              <div
                key={domain.id}
                className="p-8 rounded-2xl bg-white border border-[#CDE6E6] shadow-md hover:shadow-lg hover:scale-[1.03] transition-all duration-300 cursor-pointer"
                onClick={() => setSelectedDomain(domain)}
              >
                <div className="flex items-center gap-4 mb-4">
                  {domain.icon}
                  <h3 className="text-2xl font-extrabold text-[#3A7575]">
                    {domain.title}
                  </h3>
                </div>
                <p className="text-[#234646] opacity-80 leading-relaxed mb-6 text-[15px]">
                  {domain.description}
                </p>
                <button className="bg-[#FF877E] hover:bg-[#EB948C] text-white px-5 py-2.5 rounded-lg font-semibold shadow-md transition-all">
                  Explore Careers →
                </button>
              </div>
            ))}
          </div>
        </>
      )}

      {/* ===================== CAREERS IN DOMAIN ===================== */}
      {selectedDomain && !selectedCareer && (
        <div>
          <button
            onClick={() => setSelectedDomain(null)}
            className="flex items-center gap-1 text-[#3A7575] font-semibold mb-6 hover:underline"
          >
            <ChevronLeft size={20} /> Back to Domains
          </button>

          <h2 className="text-3xl font-bold text-[#234646] mb-8">
            {selectedDomain.title}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {selectedDomain.careers.map((career) => (
              <div
                key={career}
                className="p-6 bg-white border border-[#DCEFEF] rounded-xl shadow-sm hover:shadow-md transition-all"
              >
                <h3 className="text-xl font-bold text-[#3A7575] mb-3">
                  {career}
                </h3>
                <p className="text-gray-700 leading-relaxed text-[15px] mb-4">
                  {careerDetails[career]?.overview ||
                    "Explore more about this career path."}
                </p>
                <button
                  onClick={() => setSelectedCareer(career)}
                  className="bg-[#3A7575] hover:bg-[#2E5E5E] text-white px-4 py-2 rounded-lg text-sm font-medium shadow-md"
                >
                  View Overview
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ===================== CAREER OVERVIEW MODAL ===================== */}
      {selectedCareer && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl p-8 relative">
            <button
              onClick={() => setSelectedCareer(null)}
              className="absolute top-3 right-4 text-gray-500 hover:text-gray-800 text-2xl"
            >
              &times;
            </button>

            <h2 className="text-3xl font-bold text-[#234646] mb-2">
              {selectedCareer}
            </h2>
            <p className="text-gray-700 mb-5 leading-relaxed text-[15px]">
              {careerDetails[selectedCareer]?.overview}
            </p>

            <ul className="list-disc ml-6 text-gray-600 space-y-2 text-[15px]">
              <li>
                <strong>Job Responsibilities:</strong>{" "}
                {careerDetails[selectedCareer]?.responsibilities?.join(" ")}
              </li>
              <li>
                <strong>Education Requirements:</strong>{" "}
                {careerDetails[selectedCareer]?.education}
              </li>
              <li>
                <strong>Salary & Benefits:</strong>{" "}
                {careerDetails[selectedCareer]?.salary}
              </li>
              <li>
                <strong>Growth Opportunities:</strong>{" "}
                {careerDetails[selectedCareer]?.growth}
              </li>
              <li>
                <strong>Industry Culture:</strong>{" "}
                {careerDetails[selectedCareer]?.culture}
              </li>
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}
