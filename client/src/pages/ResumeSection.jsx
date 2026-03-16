import { useEffect, useState } from "react";
import { useTheme } from "../context/ThemeContext";
import { FaGraduationCap } from "react-icons/fa";
import { FaLaptopCode } from "react-icons/fa";
import { FaTrophy } from "react-icons/fa";
import { FaJava, FaAws } from "react-icons/fa";

export default function ResumeSection() {
  const { dark } = useTheme();
  const [activeSection, setActiveSection] = useState("page-1");

  useEffect(() => {
  const sections = document.querySelectorAll("div[id^='page-']");

  const observer = new IntersectionObserver(
    (entries) => {
      // Get only visible sections
      const visibleSections = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

      if (visibleSections.length > 0) {
        setActiveSection(visibleSections[0].target.id);
      }
    },
    {
      threshold: [0.2, 0.4, 0.6, 0.8],
    }
  );

  sections.forEach((section) => observer.observe(section));

  return () => {
    sections.forEach((section) => observer.unobserve(section));
  };
}, []);

  return (
    <section
      id="resume"
      className="relative py-24 transition-colors duration-500"
      style={{
        backgroundColor: dark ? "#100028" : "#ffffff",
      }}
    >
      {/* DARK MODE GLOW EFFECTS */}
      {dark && (
        <>
          <div className="absolute top-20 left-10 w-72 h-72 bg-purple-600/20 blur-[120px] rounded-full pointer-events-none" />
          <div className="absolute bottom-20 right-10 w-72 h-72 bg-indigo-600/20 blur-[120px] rounded-full pointer-events-none" />
        </>
      )}

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row gap-10">

          {/* ================= LEFT NAV ================= */}
          <div className="md:w-1/4">
            <nav className="sticky top-24">
              <ul
                className={`space-y-4 text-lg font-medium transition-colors ${dark ? "text-gray-300" : "text-gray-700"
                  }`}
              >
                {[
                  { id: "page-1", label: "- Education" },
                  { id: "page-2", label: "- Experience" },
                  { id: "page-3", label: "- Skills" },
                  { id: "page-4", label: "- Awards" },
                  { id: "page-5", label: "- Certifications" },
                ].map((item) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className={`block transition-all duration-300 ${activeSection === item.id
                        ? "text-cyan-400 scale-110 text-2xl font-bold"
                        : "hover:text-cyan-400"
                        }`}
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* ================= RIGHT CONTENT ================= */}
          <div className="md:w-3/4 space-y-20">

            {/* EDUCATION */}
            <div id="page-1">
              <h2 className={`text-4xl font-bold mb-10 ${dark ? "text-white" : "text-black"}`}>
                Education
              </h2>

              {[
                {
                  date: "2022-2024",
                  title: "Master's in Computer Applications",
                  org: "Biju Patnaik University of Technology (BPUT)",
                  desc: "Focused on advanced software development, building scalable web applications using MongoDB, Express.js, React, and Node.js.",
                },
                {
                  date: "2019-2022",
                  title: "Bachelor of Science",
                  org: "Utkal University",
                  desc: "Completed undergraduate studies with a strong foundation in analytical thinking, research, and problem-solving, which later supported my transition into software development and full-stack technologies.",
                },
              ].map((item, i) => (
                <div key={i} className="flex gap-6 mb-8">

                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-cyan-400 to-indigo-500
                flex items-center justify-center 
                text-white text-2xl flex-shrink-0 shadow-lg shadow-cyan-500/30
                transition-all duration-300 hover:scale-110">
                    <FaGraduationCap />
                  </div>

                  <div>
                    <span className="text-sm text-gray-400">{item.date}</span>

                    <h3 className={`text-xl font-semibold ${dark ? "text-white" : "text-black"}`}>
                      {item.title}
                    </h3>

                    <p className="text-cyan-400">{item.org}</p>

                    <p className={`${dark ? "text-gray-400" : "text-gray-500"} mt-2`}>
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* EXPERIENCE */}
            <div id="page-2">
              <h2 className={`text-4xl font-bold mb-10 ${dark ? "text-white" : "text-black"}`}>
                Experience
              </h2>

              {[
                {
                  date: "Jan 2025 - Mar 2025",
                  title: "Software Developer",
                  org: "Ajatus Software Pvt Ltd",
                  desc: "Contributed to IoT-based solutions focusing on device connectivity and data handling. Also developed and maintained full-stack applications using React.js, Node.js, and Express.js. Worked with PostgreSQL, MongoDB, and MySQL, and handled Docker containerization, deployment on Ubuntu servers, and configured Nginx for production environments.",
                },
                {
                  date: "Sep 2024 - Dec 2024",
                  title: "Software Developer Intern",
                  org: "Ajatus Software Pvt Ltd",
                  desc: "Worked on a Workforce Management System (WFMS) using React.js, Node.js, Express.js, and MySQL. Contributed to microservices-based architecture and implemented asynchronous communication using RabbitMQ.",
                },
              ].map((item, i) => (
                <div key={i} className="flex gap-6 mb-8">

                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-cyan-400 to-indigo-500
                flex items-center justify-center 
                text-white text-2xl flex-shrink-0 shadow-lg shadow-cyan-500/30
                transition-all duration-300 hover:scale-110">
                    <FaLaptopCode />
                  </div>

                  <div>
                    <span className="text-sm text-gray-400">{item.date}</span>

                    <h3 className={`text-xl font-semibold ${dark ? "text-white" : "text-black"}`}>
                      {item.title}
                    </h3>

                    <p className="text-cyan-400">{item.org}</p>

                    <p className={`${dark ? "text-gray-400" : "text-gray-500"} mt-2`}>
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* SKILLS */}
            <div id="page-3">
              <h2 className={`text-4xl font-bold mb-12 ${dark ? "text-white" : "text-black"}`}>
                Skills
              </h2>

              {/* ================= CORE TECHNOLOGIES ================= */}
              <div className="mb-16">
                <h3 className={`text-2xl font-semibold mb-8 ${dark ? "text-cyan-400" : "text-cyan-600"}`}>
                  Core Technologies
                </h3>

                <div className="grid md:grid-cols-3 gap-10">
                  {[
                    { name: "React.js", percent: 90 },
                    { name: "Node.js", percent: 88 },
                    { name: "Microservices Architecture", percent: 85 },
                  ].map((skill, i) => (
                    <div key={i} className="text-center">
                      <div className="w-36 h-36 mx-auto rounded-full 
                          border-8 border-cyan-400 
                          flex items-center justify-center
                          shadow-lg shadow-cyan-500/20">
                        <span className={`text-2xl font-bold ${dark ? "text-white" : "text-black"}`}>
                          {skill.percent}%
                        </span>
                      </div>

                      <h3 className={`mt-4 text-xl font-semibold ${dark ? "text-white" : "text-black"}`}>
                        {skill.name}
                      </h3>

                      <p className="text-gray-400">Advanced</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* ================= BACKEND & DATABASE ================= */}
              <div className="mb-16">
                <h3 className={`text-2xl font-semibold mb-6 ${dark ? "text-cyan-400" : "text-cyan-600"}`}>
                  Backend & Databases
                </h3>

                <div className="grid md:grid-cols-2 gap-8">
                  {[
                    { name: "Express.js", value: 90 },
                    { name: "MongoDB", value: 85 },
                    { name: "PostgreSQL", value: 80 },
                    { name: "MySQL", value: 85 },
                    { name: "RabbitMQ", value: 75 },
                  ].map((skill, i) => (
                    <div key={i}>
                      <h3 className={`${dark ? "text-white" : "text-black"} mb-2`}>
                        {skill.name}
                      </h3>

                      <div className={`${dark ? "bg-gray-700" : "bg-gray-200"} h-3 rounded-full`}>
                        <div
                          className="bg-gradient-to-r from-cyan-400 to-indigo-500 h-3 rounded-full"
                          style={{ width: `${skill.value}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* ================= DEVOPS & TOOLS ================= */}
              <div>
                <h3 className={`text-2xl font-semibold mb-6 ${dark ? "text-cyan-400" : "text-cyan-600"}`}>
                  DevOps & Tools
                </h3>

                <div className="grid md:grid-cols-2 gap-8">
                  {[
                    { name: "Docker", value: 75 },
                    { name: "Ubuntu Server", value: 80 },
                    { name: "Nginx & Deployment", value: 80 },
                    { name: "Git", value: 85 },
                  ].map((skill, i) => (
                    <div key={i}>
                      <h3 className={`${dark ? "text-white" : "text-black"} mb-2`}>
                        {skill.name}
                      </h3>

                      <div className={`${dark ? "bg-gray-700" : "bg-gray-200"} h-3 rounded-full`}>
                        <div
                          className="bg-gradient-to-r from-cyan-400 to-indigo-500 h-3 rounded-full"
                          style={{ width: `${skill.value}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* AWARDS */}
            <div id="page-4">
              <h2 className={`text-4xl font-bold mb-10 ${dark ? "text-white" : "text-black"}`}>
                Awards
              </h2>

              <div className="flex gap-6 mb-8">
                <div className="w-12 h-12 rounded-full 
                    bg-gradient-to-br from-cyan-400 to-indigo-500
                    flex items-center justify-center 
                    text-white text-2xl 
                    flex-shrink-0 shadow-lg shadow-cyan-500/30
                    transition-all duration-300 hover:scale-110">
                  <FaTrophy />
                </div>

                <div>
                  <span className="text-sm text-gray-400">2024</span>

                  <h3 className={`text-xl font-semibold ${dark ? "text-white" : "text-black"}`}>
                    Best Student of the Year
                  </h3>

                  <p className="text-cyan-400">
                    Biju Patnaik University of Technology
                  </p>

                  <p className={`${dark ? "text-gray-400" : "text-gray-500"} mt-2`}>
                    Recognized for outstanding academic performance, technical excellence, and overall contribution during the MCA program.
                  </p>
                </div>
              </div>
            </div>

            {/* Certifications */}
            <div id="page-5">
              <h2 className={`text-4xl font-bold mb-10 ${dark ? "text-white" : "text-black"}`}>
                Certifications
              </h2>

              {/* ===== Core Java Certificate ===== */}
              <div className="flex gap-6 mb-8">
                <div className="w-12 h-12 rounded-full 
                    bg-gradient-to-br from-cyan-400 to-indigo-500
                    flex items-center justify-center 
                    text-white text-3xl 
                    flex-shrink-0 shadow-lg shadow-cyan-500/30
                    transition-all duration-300 hover:scale-110">
                  <FaJava />
                </div>

                <div>
                  <span className="text-sm text-gray-400">2023</span>

                  <h3 className={`text-xl font-semibold ${dark ? "text-white" : "text-black"}`}>
                    Core Java Certification
                  </h3>

                  <p className="text-cyan-400">
                    LIT – Lakshya Institute of Technology
                  </p>

                  <p className={`${dark ? "text-gray-400" : "text-gray-500"} mt-2`}>
                    Completed professional training in Core Java covering OOP concepts, collections, exception handling, and backend fundamentals.
                  </p>
                </div>
              </div>

              {/* ===== AWS Certificate ===== */}
              <div className="flex gap-6 mb-8">
                <div className="w-12 h-12 rounded-full 
                    bg-gradient-to-br from-cyan-400 to-indigo-500
                    flex items-center justify-center 
                    text-white text-3xl 
                    flex-shrink-0 shadow-lg shadow-cyan-500/30
                    transition-all duration-300 hover:scale-110">
                  <FaAws />
                </div>

                <div>
                  <span className="text-sm text-gray-400">2026</span>

                  <h3 className={`text-xl font-semibold ${dark ? "text-white" : "text-black"}`}>
                    AWS Certification
                  </h3>

                  <p className="text-cyan-400">
                    Amazon Web Services
                  </p>

                  <p className={`${dark ? "text-gray-400" : "text-gray-500"} mt-2`}>
                    Gained foundational knowledge of cloud computing, AWS services, deployment models, and cloud infrastructure management.
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}