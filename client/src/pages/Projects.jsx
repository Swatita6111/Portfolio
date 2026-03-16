import React from "react";
import { useTheme } from "../context/ThemeContext";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

const projects = [
    {
        title: "AI SaaS Dashboard",
        desc: "Modern analytics dashboard with real-time AI insights and data visualization.",
        image: "https://picsum.photos/600/400?1",
        tech: ["React", "Node.js", "Tailwind"],
        github: "#",
        live: "#",
    },
    {
        title: "E-Commerce Platform",
        desc: "Full-stack shopping platform with payments and admin panel.",
        image: "https://picsum.photos/600/400?2",
        tech: ["Next.js", "Stripe", "MongoDB"],
        github: "#",
        live: "#",
    },
    {
        title: "Travel Booking App",
        desc: "Smart booking system with trip management and vendor dashboard.",
        image: "https://picsum.photos/600/400?3",
        tech: ["React", "Express", "MySQL"],
        github: "#",
        live: "#",
    },
];

export default function Projects() {
    const { dark } = useTheme();

    return (
        <section
        id="projects"
            className="relative py-24 transition-colors duration-500 overflow-hidden"
            style={{
                backgroundColor: dark ? "#100028" : "#ffffff",
            }}
        >
            {/* Glow Background (dark only) */}
            {dark && (
                <>
                    <div className="absolute top-20 left-20 w-80 h-80 bg-purple-600/20 blur-[140px] rounded-full" />
                    <div className="absolute bottom-10 right-10 w-80 h-80 bg-indigo-600/20 blur-[140px] rounded-full" />
                </>
            )}

            <div className="relative max-w-7xl mx-auto px-6">
                {/* Heading */}
                <div className="text-center mb-16">
                    <h2
                        className={`text-4xl font-bold -mt-12 ${dark ? "text-white" : "text-gray-900"
                            }`}
                    >
                        My Projects
                    </h2>

                    <p
                        className={`mt-4 max-w-2xl mx-auto ${dark ? "text-gray-400" : "text-gray-500"
                            }`}
                    >
                        A collection of projects showcasing modern development, UI design,
                        and scalable architecture.
                    </p>
                </div>

                {/* Projects Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
                    {projects.map((project, index) => (
                        <div
                            key={index}
                            className={`
                group relative rounded-2xl overflow-hidden
                transition-all duration-500
                hover:-translate-y-3
                ${dark
                                    ? "bg-white/5 border border-white/10 backdrop-blur-xl"
                                    : "bg-white border border-gray-200 shadow-lg"
                                }
                hover:shadow-[0_20px_40px_rgba(0,191,255,0.18)]
              `}
                        >
                            {/* ✅ Animated Border Hover */}
                            {/* Animated Border */}
                            <span
                                className="
    pointer-events-none
    absolute inset-0 z-20
    rounded-2xl
    border-2 border-cyan-400
    opacity-0 scale-95
    transition-all duration-500
    group-hover:opacity-100
    group-hover:scale-100
  "
                            ></span>

                            {/* Image */}
                            <div className="overflow-hidden relative z-10">
                                <img
                                    src={project.image}
                                    alt={project.title}
                                    className="w-full h-52 object-cover transition-transform duration-500 group-hover:scale-110"
                                />
                            </div>

                            {/* Content */}
                            <div className="p-6 relative z-10">
                                <h3
                                    className={`text-xl font-semibold mb-3 ${dark ? "text-white" : "text-gray-900"
                                        }`}
                                >
                                    {project.title}
                                </h3>

                                <p
                                    className={`text-sm mb-4 ${dark ? "text-gray-400" : "text-gray-500"
                                        }`}
                                >
                                    {project.desc}
                                </p>

                                {/* Tech Tags */}
                                <div className="flex flex-wrap gap-2 mb-5">
                                    {project.tech.map((tech, i) => (
                                        <span
                                            key={i}
                                            className={`text-xs px-3 py-1 rounded-full transition
                        ${dark
                                                    ? "bg-indigo-500/20 text-indigo-300"
                                                    : "bg-indigo-100 text-indigo-600"
                                                }
                        group-hover:scale-105
                      `}
                                        >
                                            {tech}
                                        </span>
                                    ))}
                                </div>

                                {/* Buttons */}
                                <div className="flex gap-4">
                                    <a
                                        href={project.github}
                                        className={`flex items-center gap-2 text-sm font-medium transition ${dark
                                            ? "text-gray-300 hover:text-white"
                                            : "text-gray-600 hover:text-black"
                                            }`}
                                    >
                                        <FaGithub /> Code
                                    </a>

                                    <a
                                        href={project.live}
                                        className="flex items-center gap-2 text-sm font-medium text-indigo-500 hover:text-indigo-600 transition"
                                    >
                                        <FaExternalLinkAlt /> Live
                                    </a>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}