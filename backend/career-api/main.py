from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import joblib
import uvicorn

# ✅ Load trained model
try:
    model = joblib.load("career_model.pkl")
    print("✅ Model loaded successfully!")
except Exception as e:
    print("❌ Error loading model:", e)
    model = None

# ✅ Initialize FastAPI app
app = FastAPI(title="CareerCraft AI Model API", version="3.0")

# ✅ Allow frontend (React) connections
origins = [
    "http://localhost:3000",
    "http://127.0.0.1:3000",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ✅ Input Schema
class CareerInput(BaseModel):
    education: str
    stream: str
    interests: str
    skills: str
    strengths: str


# =========================
# Career data with unique fields:
# responsibilities, education_requirements, salary_benefits,
# growth_opportunities, industry_culture, skills, roadmap, overview
# =========================
career_info = {
    "Software Developer": {
        "overview": (
            "Software Developers are the digital architects of our world. They design and build software systems "
            "that power apps, services, and enterprise solutions—balancing pragmatic engineering with creative problem-solving."
        ),
        "responsibilities": [
            "Write, review and maintain application code.",
            "Design features and system components with scalability in mind.",
            "Debug, profile and optimize software performance.",
            "Collaborate with product, QA and design teams."
        ],
        "education_requirements": (
            "Bachelor’s in Computer Science/IT or equivalent. Bootcamps and relevant certifications (React, Node, AWS) help."
        ),
        "salary_benefits": "₹5–18 LPA (entry to mid); higher in large tech firms. Benefits often include stock options, health insurance, and learning budgets.",
        "growth_opportunities": "Fast — progress to Senior Developer, Tech Lead, Architect or Product roles; opportunities for specialization in backend, frontend, cloud, or data.",
        "industry_culture": "Collaborative, agile, delivery-focused; values continuous learning, code reviews, and experimentation.",
        "skills": ["Python", "JavaScript", "Git", "APIs", "Cloud"],
        "roadmap": {
            "Foundation (Months 1-3)": ["Programming basics", "Version control"],
            "Intermediate (Months 4-8)": ["Data structures & web fundamentals"],
            "Advanced (Months 9-12)": ["System design & testing"],
            "Professional (Months 13-24)": ["Cloud, DevOps, leadership"]
        }
    },
    "Mechanical Engineer": {
        "overview": (
            "Mechanical Engineers design and optimize mechanical systems—bridging theory and manufacturing to build reliable products."
        ),
        "responsibilities": [
            "Create mechanical designs using CAD.",
            "Simulate and test prototypes (FEA, performance tests).",
            "Work with manufacturing to transfer designs to production.",
            "Maintain quality and compliance documentation."
        ],
        "education_requirements": "Bachelor’s in Mechanical Engineering; hands-on labs and CAD experience are essential. Postgrad or specializations add value.",
        "salary_benefits": "₹4–12 LPA depending on industry (automotive, manufacturing, energy). Benefits often include PF, medical, and performance bonuses.",
        "growth_opportunities": "Steady — roles in R&D, project engineering, manufacturing management, or product design; specialization in robotics or thermodynamics possible.",
        "industry_culture": "Practical, process-driven, safety- and standards-oriented; teamwork between design and factory floors.",
        "skills": ["CAD", "FEA", "Thermodynamics", "Mathematics"],
        "roadmap": {
            "Foundation (Months 1-3)": ["Engineering fundamentals", "Statics & dynamics"],
            "Intermediate (Months 4-8)": ["CAD", "Materials"],
            "Advanced (Months 9-12)": ["FEA & system optimization"],
            "Professional (Months 13-24)": ["Industry projects & internships"]
        }
    },
    "AI Engineer": {
        "overview": (
            "AI Engineers build intelligent systems—turning data into models that automate decisions and enable smart products."
        ),
        "responsibilities": [
            "Design, train and evaluate ML/DL models.",
            "Prepare and pipeline data for model training.",
            "Integrate models into production and monitor performance.",
            "Research state-of-the-art approaches and tune models."
        ],
        "education_requirements": "Bachelor’s/Master’s in CS, Data Science, or related; strong math/statistics background. Advanced degrees or research experience are a plus.",
        "salary_benefits": "₹8–30 LPA depending on specialization and company; roles in research labs or advanced AI teams often pay more.",
        "growth_opportunities": "Rapid — roles in research, MLOps, AI product leadership, or specialized domains (NLP, CV).",
        "industry_culture": "Research-oriented, experimental, cross-disciplinary; values reproducibility and ethical considerations.",
        "skills": ["Python", "TensorFlow/PyTorch", "Statistics", "Data Engineering"],
        "roadmap": {
            "Foundation (Months 1-3)": ["Math for ML", "Python"],
            "Intermediate (Months 4-8)": ["Classical ML", "Feature engineering"],
            "Advanced (Months 9-12)": ["Deep Learning", "Model tuning"],
            "Professional (Months 13-24)": ["Deployment & MLOps", "Research projects"]
        }
    },
    "Data Analyst": {
        "overview": (
            "Data Analysts turn messy data into clear insights—helping teams make decisions backed by evidence and visualization."
        ),
        "responsibilities": [
            "Collect, clean and analyze datasets.",
            "Build dashboards and reports to communicate insights.",
            "Work with stakeholders to define metrics and KPIs.",
            "Translate findings into actionable recommendations."
        ],
        "education_requirements": "Bachelor’s in Statistics, Economics, Math, or related. Practical training in SQL, Excel and BI tools is critical.",
        "salary_benefits": "₹4–10 LPA typically; benefits include training allowances and performance bonuses.",
        "growth_opportunities": "Progress to Senior Analyst, BI Engineer, or Data Scientist roles; specialization in industry domains increases value.",
        "industry_culture": "Analytical, collaborative with product and business teams; emphasizes storytelling with data.",
        "skills": ["SQL", "Excel", "Tableau/Power BI", "Python (pandas)"],
        "roadmap": {
            "Foundation (Months 1-3)": ["Excel & stats basics"],
            "Intermediate (Months 4-8)": ["SQL & visualization"],
            "Advanced (Months 9-12)": ["Predictive analytics"],
            "Professional (Months 13-24)": ["Big Data & leadership"]
        }
    },
    "UI/UX Designer": {
        "overview": (
            "UI/UX Designers craft experiences that are intuitive and beautiful—balancing user needs, business goals, and technology."
        ),
        "responsibilities": [
            "Conduct user research and usability tests.",
            "Design wireframes, prototypes and final UI components.",
            "Define interaction patterns and accessibility guidelines.",
            "Work with developers to ensure design fidelity."
        ],
        "education_requirements": "Degree or diploma in Design/HCI recommended; strong portfolio and tool proficiency (Figma, Sketch) required.",
        "salary_benefits": "₹5–18 LPA depending on portfolio and experience; often includes remote flexibility and learning budgets.",
        "growth_opportunities": "High — senior UX roles, product design leadership, or specialization in research or motion design.",
        "industry_culture": "Creative, user-centered, iterative; values feedback, prototypes and empathy-driven design.",
        "skills": ["Figma", "User Research", "Prototyping", "Accessibility"],
        "roadmap": {
            "Foundation (Months 1-3)": ["Design basics & tools"],
            "Intermediate (Months 4-8)": ["User research & prototyping"],
            "Advanced (Months 9-12)": ["Usability testing & systems"],
            "Professional (Months 13-24)": ["Design systems & leadership"]
        }
    },
    "Financial Analyst": {
        "overview": (
            "Financial Analysts analyze data to guide investments, budgeting and corporate strategy—translating numbers into decisions."
        ),
        "responsibilities": [
            "Prepare financial models and forecasts.",
            "Analyze statements and market data.",
            "Advise on investment opportunities and risks.",
            "Support budgeting and strategic planning."
        ],
        "education_requirements": "Bachelor’s in Finance, Commerce, or Economics. CFA/CA or advanced finance certifications are highly valued.",
        "salary_benefits": "₹6–20 LPA depending on role (analyst to senior analyst). Benefits often include bonuses and stock-related incentives.",
        "growth_opportunities": "Strong — advance to Senior Analyst, Portfolio Manager, or CFO-track roles.",
        "industry_culture": "Performance-driven, data-focused, and deadline-sensitive; often fast-paced during reporting cycles.",
        "skills": ["Excel modeling", "Accounting", "Valuation", "Power BI"],
        "roadmap": {
            "Foundation (Months 1-3)": ["Accounting basics", "Excel"],
            "Intermediate (Months 4-8)": ["Financial statements", "valuation basics"],
            "Advanced (Months 9-12)": ["Modeling & forecasting"],
            "Professional (Months 13-24)": ["CFA prep & portfolio projects"]
        }
    },
    "Business Analyst": {
        "overview": (
            "Business Analysts bridge strategy and execution—defining requirements, improving processes and enabling successful projects."
        ),
        "responsibilities": [
            "Elicit and document stakeholder requirements.",
            "Map and optimize business processes.",
            "Translate business needs into technical specs.",
            "Support testing and change management."
        ],
        "education_requirements": "Bachelor’s in Business/IT; certifications like CBAP or PMI-PBA boost credibility.",
        "salary_benefits": "₹5–15 LPA; roles in product-heavy startups or consulting often pay more with project bonuses.",
        "growth_opportunities": "Excellent — route to Product Manager, Project Lead, or domain specialist roles.",
        "industry_culture": "Consultative, cross-functional, and solution-oriented; heavy stakeholder interaction.",
        "skills": ["Requirements gathering", "Process modeling", "SQL", "Excel"],
        "roadmap": {
            "Foundation (Months 1-3)": ["Business basics & communication"],
            "Intermediate (Months 4-8)": ["Data tools & process analysis"],
            "Advanced (Months 9-12)": ["Agile & stakeholder mgmt"],
            "Professional (Months 13-24)": ["Certifications & leadership"]
        }
    },
    "Doctor": {
        "overview": (
            "Doctors diagnose and treat medical conditions—combining scientific knowledge with patient care to improve health outcomes."
        ),
        "responsibilities": [
            "Assess patients, diagnose conditions and plan treatments.",
            "Perform clinical procedures and surgeries (if specialized).",
            "Coordinate with healthcare teams; document patient care.",
            "Keep current with medical research and best practices."
        ],
        "education_requirements": "MBBS followed by MD/MS for specialization; licensing exams (NEET PG, others) and internships required.",
        "salary_benefits": "₹8–40 LPA (varies widely by specialization and experience). Benefits include medical insurance, clinical allowances, and research grants.",
        "growth_opportunities": "Excellent — specialist consultants, clinical leads, academic positions, or private practice ownership.",
        "industry_culture": "High-responsibility, ethical, team-based and service-oriented with long hours in many roles.",
        "skills": ["Clinical diagnosis", "Surgical skills (if required)", "Patient communication"],
        "roadmap": {
            "Foundation (Months 1-3)": ["Anatomy & physiology basics"],
            "Intermediate (Months 4-8)": ["Clinical fundamentals & pathology"],
            "Advanced (Months 9-12)": ["Clinical rotations"],
            "Professional (Months 13-24)": ["Residency & specialization"]
        }
    },
    "Psychologist": {
        "overview": (
            "Psychologists study behavior and provide therapeutic support—helping people manage mental health and improve well-being."
        ),
        "responsibilities": [
            "Assess and diagnose mental health conditions.",
            "Conduct therapy sessions and develop intervention plans.",
            "Perform psychological testing and research.",
            "Collaborate with medical professionals when needed."
        ],
        "education_requirements": "Bachelor’s followed by Master’s/PhD in Psychology for clinical practice; licensing/certification required for therapy.",
        "salary_benefits": "₹4–18 LPA depending on specialization and practice setting; private practice income varies by client base.",
        "growth_opportunities": "Strong — clinical lead roles, private practice, organizational consultancy, or research careers.",
        "industry_culture": "Empathetic, confidential, research-supported; emphasizes ethics and continuing professional development.",
        "skills": ["Counseling", "Assessment", "Research methods", "Active listening"],
        "roadmap": {
            "Foundation (Months 1-3)": ["Intro to psychology"],
            "Intermediate (Months 4-8)": ["Therapeutic approaches"],
            "Advanced (Months 9-12)": ["Assessment & supervised practice"],
            "Professional (Months 13-24)": ["Licensing & specialization"]
        }
    },
    "Teacher": {
        "overview": (
            "Teachers educate and mentor students—creating learning experiences that build knowledge, skills and confidence."
        ),
        "responsibilities": [
            "Plan and deliver lessons aligned to curriculum.",
            "Assess student progress and provide feedback.",
            "Manage classroom dynamics and foster a safe learning environment.",
            "Engage with parents and colleagues to support student growth."
        ],
        "education_requirements": "Degree in subject area plus B.Ed (or equivalent teaching certification). Continuous professional development recommended.",
        "salary_benefits": "₹3–12 LPA depending on institution and level (school/college). Benefits often include pensions, medical and paid leave.",
        "growth_opportunities": "Steady — roles in academic leadership, curriculum design, or specialized educational consultancy.",
        "industry_culture": "Supportive, student-centered, and structured; emphasizes mentorship and assessment.",
        "skills": ["Lesson planning", "Assessment", "Classroom management", "Communication"],
        "roadmap": {
            "Foundation (Months 1-3)": ["Education theory & basics"],
            "Intermediate (Months 4-8)": ["Classroom techniques"],
            "Advanced (Months 9-12)": ["Assessment & pedagogy"],
            "Professional (Months 13-24)": ["Teaching practice & certification"]
        }
    },
    "Civil Engineer": {
        "overview": (
            "Civil Engineers design and deliver infrastructure that shapes cities—ensuring structures are safe, sustainable and efficient."
        ),
        "responsibilities": [
            "Design structural elements and foundations.",
            "Plan construction sequences and manage site activities.",
            "Estimate costs, prepare specs, and ensure code compliance.",
            "Coordinate with multidisciplinary teams and contractors."
        ],
        "education_requirements": "Bachelor’s in Civil Engineering; licensure and specialized courses (BIM, structural design) recommended.",
        "salary_benefits": "₹3.5–15 LPA depending on role and projects. Benefits typically include allowances for field work and insurance.",
        "growth_opportunities": "Consistent — project management, consultancy, or specialist roles in structural, geotech or transportation engineering.",
        "industry_culture": "Project-driven, field-focused, and deadline/permit-sensitive; values safety and regulatory adherence.",
        "skills": ["AutoCAD/Civil-3D", "Structural analysis", "Surveying", "Project estimation"],
        "roadmap": {
            "Foundation (Months 1-3)": ["Technical drawing", "engineering basics"],
            "Intermediate (Months 4-8)": ["Materials & surveying"],
            "Advanced (Months 9-12)": ["Structural design"],
            "Professional (Months 13-24)": ["Field projects & BIM"]
        }
    },
    "Actor": {
        "overview": (
            "Actors bring characters to life—using voice, movement and emotional truth to tell stories across stage and screen."
        ),
        "responsibilities": [
            "Study and interpret scripts and characters.",
            "Rehearse scenes and collaborate with directors.",
            "Perform in theatre, film or digital media.",
            "Attend auditions and maintain a professional network."
        ],
        "education_requirements": "Formal acting training is beneficial but not mandatory; workshops, theatre experience and a portfolio/showreel help.",
        "salary_benefits": "Highly variable — from modest pay for theatre to substantial earnings for established film/TV actors. Benefits depend on contracts and projects.",
        "growth_opportunities": "Unpredictable — success depends on talent, exposure, networking and market fit; potential for high rewards.",
        "industry_culture": "Creative, competitive, and project-based; values resilience, adaptability and continuous practice.",
        "skills": ["Acting technique", "Voice", "Improvisation", "Camera presence"],
        "roadmap": {
            "Foundation (Months 1-3)": ["Acting basics & voice training"],
            "Intermediate (Months 4-8)": ["Theatre practice & auditions"],
            "Advanced (Months 9-12)": ["Screen acting & collaborations"],
            "Professional (Months 13-24)": ["Showreel & networking"]
        }
    },
    "Journalist": {
        "overview": (
            "Journalists research and report stories that inform the public—combining investigation, ethics and clear writing."
        ),
        "responsibilities": [
            "Research topics, verify facts and interview sources.",
            "Write clear, timely articles or scripts.",
            "Work with editors and multimedia teams for publishing.",
            "Maintain ethical standards and source confidentiality."
        ],
        "education_requirements": "Degree in Journalism/Mass Communication or strong writing portfolio; internships with media houses are valuable.",
        "salary_benefits": "₹3–12 LPA depending on media house and role. Benefits may include press perks and travel allowances.",
        "growth_opportunities": "Steady — senior reporter, editor, anchor or specialist investigative roles are common progressions.",
        "industry_culture": "Deadline-driven, fact-focused, and often high-pressure; emphasizes ethics and verification.",
        "skills": ["Writing", "Research", "Interview techniques", "Multimedia basics"],
        "roadmap": {
            "Foundation (Months 1-3)": ["Reporting basics & ethics"],
            "Intermediate (Months 4-8)": ["Interviewing & multimedia"],
            "Advanced (Months 9-12)": ["Investigative techniques"],
            "Professional (Months 13-24)": ["Portfolio building & internships"]
        }
    },
    "Cybersecurity Analyst": {
        "overview": (
            "Cybersecurity Analysts protect systems and data—anticipating attacks and building defenses to keep organizations secure."
        ),
        "responsibilities": [
            "Monitor systems and logs for suspicious activity.",
            "Perform vulnerability assessments and penetration testing.",
            "Respond to incidents and remediate threats.",
            "Develop and maintain security policies & controls."
        ],
        "education_requirements": "Degree in CS/IT or cybersecurity; certifications (CompTIA Security+, CEH, CISSP) strengthen credentials.",
        "salary_benefits": "₹6–25 LPA depending on seniority and industry; often includes certification support and security clearances.",
        "growth_opportunities": "Excellent — specialist roles in incident response, threat intel, or CISO-track leadership.",
        "industry_culture": "High-attention to detail, compliance-focused, and security-first mindset with rapid incident-response cycles.",
        "skills": ["Network security", "SIEM tools", "Linux", "Scripting", "Forensics"],
        "roadmap": {
            "Foundation (Months 1-3)": ["Networking & OS basics"],
            "Intermediate (Months 4-8)": ["Vulnerability assessment"],
            "Advanced (Months 9-12)": ["Incident response & forensics"],
            "Professional (Months 13-24)": ["Certifications & real-world projects"]
        }
    },
    "Lawyer": {
        "overview": (
            "Lawyers interpret and apply the law to protect rights, provide counsel and represent clients across civil, criminal and corporate arenas."
        ),
        "responsibilities": [
            "Research legal precedents and statutes.",
            "Draft contracts and legal documents.",
            "Represent clients in negotiations and court.",
            "Advise clients on compliance and risk."
        ],
        "education_requirements": "LLB required; LLM or specialization adds depth. Bar exam / licensing required for practice.",
        "salary_benefits": "₹6–30+ LPA depending on firm, specialization and experience; senior partners may earn substantially more.",
        "growth_opportunities": "High — progression to senior counsel, partner, or judicial/academic roles.",
        "industry_culture": "Formal, analytical, and ethically-driven; values strong research and advocacy skills.",
        "skills": ["Legal research", "Drafting", "Negotiation", "Oral advocacy"],
        "roadmap": {
            "Foundation (Months 1-3)": ["Legal systems & research"],
            "Intermediate (Months 4-8)": ["Core practice areas & drafting"],
            "Advanced (Months 9-12)": ["Case preparation & moot practice"],
            "Professional (Months 13-24)": ["Internships & bar exam prep"]
        }
    },
    "Marketing Manager": {
        "overview": (
            "Marketing Managers design and deliver campaigns that connect products with people—mixing creativity with analytics to grow brands."
        ),
        "responsibilities": [
            "Define marketing strategy and objectives.",
            "Plan and run campaigns across channels.",
            "Analyze performance and optimize ROI.",
            "Coordinate with sales/product for go-to-market."
        ],
        "education_requirements": "Bachelor’s in Marketing/Business or MBA for senior roles. Certifications in digital marketing useful.",
        "salary_benefits": "₹7–25 LPA depending on seniority and company size; often includes bonuses tied to campaign results.",
        "growth_opportunities": "High — senior marketing leadership, product marketing, or agency leadership roles.",
        "industry_culture": "Fast-paced, KPI-driven, creative and collaborative across teams.",
        "skills": ["SEO", "Content strategy", "Analytics", "Campaign management"],
        "roadmap": {
            "Foundation (Months 1-3)": ["Marketing basics & consumer behavior"],
            "Intermediate (Months 4-8)": ["Digital marketing & content"],
            "Advanced (Months 9-12)": ["Campaign management & analytics"],
            "Professional (Months 13-24)": ["Leadership & strategy"]
        }
    },
    "Accountant": {
        "overview": (
            "Accountants maintain financial integrity—tracking, reporting and ensuring compliance of financial records across organizations."
        ),
        "responsibilities": [
            "Prepare and reconcile financial statements.",
            "Manage tax filings and compliance tasks.",
            "Support audits and internal controls.",
            "Advise on budgeting and financial processes."
        ],
        "education_requirements": "Bachelor’s in Commerce/Accounting; CA/CPA/ACCA certifications highly valued for advanced roles.",
        "salary_benefits": "₹4–15 LPA depending on certification and role; benefits include allowances and statutory benefits.",
        "growth_opportunities": "Stable — roles in auditing firms, corporate finance, or CFO-track positions.",
        "industry_culture": "Detail-oriented, deadline-driven and compliance-focused.",
        "skills": ["Accounting software", "Taxation", "Auditing", "Excel"],
        "roadmap": {
            "Foundation (Months 1-3)": ["Accounting basics & bookkeeping"],
            "Intermediate (Months 4-8)": ["Corporate accounting & tax"],
            "Advanced (Months 9-12)": ["Auditing & reporting"],
            "Professional (Months 13-24)": ["Certifications & internships"]
        }
    }
}

# ✅ Predict endpoint (returns new fields)
@app.post("/predict")
async def predict_career(data: CareerInput):
    if not model:
        raise HTTPException(status_code=500, detail="Model not loaded")

    try:
        user_input = f"{data.education} {data.stream} {data.interests} {data.skills} {data.strengths}"

        top_career = model.predict([user_input])[0]
        probs = model.predict_proba([user_input])[0]
        labels = model.classes_
        sorted_indices = probs.argsort()[::-1]

        recommendations = []
        for i in sorted_indices[:5]:
            name = labels[i]
            match = round(probs[i] * 100, 2)
            info = career_info.get(
                name,
                {
                    "overview": f"{name} offers diverse opportunities and continuous learning.",
                    "responsibilities": ["Perform domain-specific tasks and grow expertise."],
                    "education_requirements": "Domain-relevant degree or certifications.",
                    "salary_benefits": "Depends on industry and experience.",
                    "growth_opportunities": "Upskilling and domain specialization.",
                    "industry_culture": "Varies by organization and sector.",
                    "skills": ["Critical Thinking", "Adaptability"],
                    "roadmap": {
                        "Foundation (Months 1-3)": ["Learn basics"],
                        "Intermediate (Months 4-8)": ["Apply in projects"],
                        "Advanced (Months 9-12)": ["Master advanced topics"],
                        "Professional (Months 13-24)": ["Specialize & lead"]
                    },
                },
            )
            recommendations.append({
                "career": name,
                "match": match,
                "overview": info.get("overview"),
                "responsibilities": info.get("responsibilities"),
                "education_requirements": info.get("education_requirements"),
                "salary_benefits": info.get("salary_benefits"),
                "growth_opportunities": info.get("growth_opportunities"),
                "industry_culture": info.get("industry_culture"),
                "skills": info.get("skills"),
                "roadmap": info.get("roadmap"),
            })

        return {"top_career": top_career, "recommendations": recommendations}

    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Prediction error: {str(e)}")


# ✅ Root route
@app.get("/")
def root():
    return {"message": "CareerCraft AI Model API with Rich Career Details Ready 🚀"}


# ✅ Run locally
if __name__ == "__main__":
    uvicorn.run(app, host="127.0.0.1", port=8000)
