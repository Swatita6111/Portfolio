// About.jsx
import React from "react";
import { useTheme } from "../context/ThemeContext"; // same theme context as Hero

export default function About() {
    const { dark } = useTheme(); // use same dark/light theme

    return (
        <section
            id="about-section"
            className={`relative py-16 transition-colors duration-500`}
            style={{
                backgroundColor: dark ? "#100028" : "#ffffff",
            }}
        >
            {/* Dark theme glowing shapes */}
            {dark && (
                <>
                    <div
                        className="absolute inset-0"
                    ></div>
                    <div
                        className="absolute inset-0"
                    ></div>
                </>
            )}

            <div className="container mx-auto px-4 relative z-10">
                <div className="flex flex-col md:flex-row md:-mx-4 items-center">
                    {/* Left Image */}
                    <div className="md:w-1/2 md:px-4 mb-8 md:mb-0">
                        <div className="relative h-80 md:h-[500px] w-full overflow-hidden rounded-2xl shadow-2xl border border-cyan-400/30">
                            <div
                                className="absolute inset-0 bg-cover bg-center transform scale-110"
                                style={{ backgroundImage: "url('/images/about.jpg')" }}
                            ></div>
                            <div
                                className={`absolute inset-0 rounded-2xl ${dark ? "bg-black/40" : "bg-white/20"
                                    }`}
                            ></div>
                        </div>
                    </div>

                    {/* Right Content */}
                    <div className="md:w-1/2 md:px-4">
                        <div className="space-y-6">
                            {/* Background title */}
                            <h1 className="text-8xl font-extrabold opacity-10 select-none hidden md:block">
                                About
                            </h1>

                            <h2 className="text-3xl md:text-4xl font-bold text-gradient bg-clip-text text-transparent from-purple-400 via-pink-500 to-indigo-500">
                                About Me
                            </h2>

                            <p className="text-base md:text-lg leading-relaxed text-gray-300">
                                A small river named Duden flows by their place and supplies it
                                with the necessary regelialia.
                            </p>

                            <ul className="about-info mt-4 space-y-2 text-gray-300">
                                <li className="flex justify-between border-b border-gray-700/30 py-1">
                                    <span className="font-semibold">Name:</span>{" "}
                                    <span>Ronaldo Fredrickson</span>
                                </li>
                                <li className="flex justify-between border-b border-gray-700/30 py-1">
                                    <span className="font-semibold">Date of birth:</span>{" "}
                                    <span>November 28, 2002</span>
                                </li>
                                <li className="flex justify-between border-b border-gray-700/30 py-1">
                                    <span className="font-semibold">Address:</span>{" "}
                                    <span>San Francisco CA 97987 USA</span>
                                </li>
                                <li className="flex justify-between border-b border-gray-700/30 py-1">
                                    <span className="font-semibold">Zip code:</span>{" "}
                                    <span>1000</span>
                                </li>
                                <li className="flex justify-between border-b border-gray-700/30 py-1">
                                    <span className="font-semibold">Email:</span>{" "}
                                    <span>ronaldo@gmail.com</span>
                                </li>
                                <li className="flex justify-between py-1">
                                    <span className="font-semibold">Phone:</span>{" "}
                                    <span>+1-2234-5678-9-0</span>
                                </li>
                            </ul>

                            {/* Counter & CV Button */}
                            <div className="flex flex-col md:flex-row md:items-center mt-6 space-y-4 md:space-y-0 md:space-x-6">
                                <div className="text-2xl font-bold text-cyan-400">
                                    <span className="text-4xl mr-2">120</span>
                                    <span>Project complete</span>
                                </div>
                                <a
                                    href="/files/CV_Ronaldo.pdf"
                                    download
                                    className="px-6 py-3 rounded-lg bg-gradient-to-r from-purple-500 via-pink-500 to-indigo-500 text-white font-semibold hover:scale-105 transition-transform shadow-lg"
                                >
                                    Download CV
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}