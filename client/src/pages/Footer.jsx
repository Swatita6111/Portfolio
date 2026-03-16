import React from "react";
import { useTheme } from "../context/ThemeContext";
import {
    FaGithub,
    FaLinkedin,
    FaTwitter,
    FaEnvelope,
    FaDownload,
} from "react-icons/fa";

export default function Footer() {
    const { dark } = useTheme();

    return (
        <footer
            className="relative pt-20 pb-10 transition-colors duration-500"
            style={{
                backgroundColor: dark ? "#0b001c" : "#f9fafb",
            }}
        >
            <div className="max-w-7xl mx-auto px-6">
                {/* Top Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">

                    {/* About */}
                    <div>
                        <h3 className={`text-xl font-bold mb-4 ${dark ? "text-white" : "text-gray-900"}`}>
                            Your Name
                        </h3>

                        <p className={`${dark ? "text-gray-400" : "text-gray-600"} text-sm leading-relaxed`}>
                            Full-stack developer building scalable web applications and
                            modern user experiences using React, Node.js and cloud
                            technologies.
                        </p>

                        <a
                            href="/resume.pdf"
                            className="inline-flex items-center gap-2 mt-5 bg-cyan-400 hover:bg-indigo-600 text-white px-5 py-3 text-sm transition"
                        >
                            <FaDownload /> Download Resume
                        </a>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className={`font-semibold mb-4 ${dark ? "text-white" : "text-gray-900"}`}>
                            Quick Links
                        </h4>

                        <ul className={`space-y-3 text-sm ${dark ? "text-gray-400" : "text-gray-600"}`}>
                            <li><a href="#about-section" className="hover:text-indigo-500">About</a></li>
                            <li><a href="#services-section" className="hover:text-indigo-500">Services</a></li>
                            <li><a href="#projects-section" className="hover:text-indigo-500">Projects</a></li>
                            <li><a href="#contact-section" className="hover:text-indigo-500">Contact</a></li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className={`font-semibold mb-4 ${dark ? "text-white" : "text-gray-900"}`}>
                            Contact
                        </h4>

                        <ul className={`space-y-3 text-sm ${dark ? "text-gray-400" : "text-gray-600"}`}>
                            <li className="flex items-center gap-2">
                                <FaEnvelope /> info@yoursite.com
                            </li>
                            <li>Pune, India</li>
                            <li>Available for freelance & full-time roles</li>
                        </ul>
                    </div>

                    {/* Social */}
                    <div>
                        <h4 className={`font-semibold mb-4 ${dark ? "text-white" : "text-gray-900"}`}>
                            Connect
                        </h4>

                        <div className="flex gap-4 text-xl">
                            <a
                                href="https://github.com/yourusername"
                                className={`${dark ? "text-gray-400" : "text-gray-600"} hover:text-indigo-500`}
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <FaGithub />
                            </a>

                            <a
                                href="https://linkedin.com/in/yourusername"
                                className={`${dark ? "text-gray-400" : "text-gray-600"} hover:text-indigo-500`}
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <FaLinkedin />
                            </a>

                            <a
                                href="https://twitter.com/yourusername"
                                className={`${dark ? "text-gray-400" : "text-gray-600"} hover:text-indigo-500`}
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <FaTwitter />
                            </a>
                        </div>
                    </div>
                </div>

                {/* Divider */}
                <div
                    className={`border-t pt-6 text-center text-sm ${dark ? "border-white/10 text-gray-400" : "border-gray-200 text-gray-500"
                        }`}
                >
                    © {new Date().getFullYear()} Your Name — Built with React & Tailwind CSS
                </div>
            </div>
        </footer>
    );
}