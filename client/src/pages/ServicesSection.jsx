import React from "react";
import { useTheme } from "../context/ThemeContext";
import {
    FaCube,
    FaSlidersH,
    FaVideo,
    FaSearch,
} from "react-icons/fa";

const services = [
    {
        icon: <FaCube />,
        title: "Motion graphics",
        desc: "Whether you're halfway through the editing process, or you haven't even started, our post production services can put the finishing touches.",
    },
    {
        icon: <FaSlidersH />,
        title: "Scriptwriting and editing",
        desc: "Whether you're halfway through the editing process, or you haven't even started, our post production services can put the finishing touches.",
    },
    {
        icon: <FaVideo />,
        title: "Video distribution",
        desc: "Whether you're halfway through the editing process, or you haven't even started, our post production services can put the finishing touches.",
    },
    {
        icon: <FaSearch />,
        title: "Video hosting",
        desc: "Whether you're halfway through the editing process, or you haven't even started, our post production services can put the finishing touches.",
    },
];

export default function ServicesSection() {
    const { dark } = useTheme();

    return (
        <section
            id="services"
            className="py-28"
            style={{
                backgroundColor: dark ? "#0c0026" : "#ffffff",
            }}
        >
            <div className="max-w-7xl mx-auto px-6 lg:px-16">
                <div className="grid lg:grid-cols-12 gap-16 items-start">

                    {/* ================= LEFT SIDE ================= */}
                    <div className="lg:col-span-4">

                        <span className="uppercase tracking-[3px] text-sm text-cyan-400">
                            Our Services
                        </span>

                        <h2 className="text-4xl font-bold text-white mt-4">
                            WHAT WE DO?
                        </h2>

                        {/* cyan underline */}
                        <div className="w-14 h-[3px] bg-cyan-400 mt-4 mb-8"></div>

                        <p className="text-gray-400 leading-relaxed mb-10">
                            If you hire a videographer of our team you will get a video
                            professional to make a custom video for your business and,
                            once the project is over.
                        </p>

                        {/* corner border button */}
                        <button className="relative px-8 py-3 text-sm tracking-widest text-white group overflow-hidden">

                            VIEW ALL SERVICES

                            {/* --- CORNERS (always visible) --- */}
                            <span className="absolute z-10 left-0 top-0 w-5 h-5 border-l-2 border-t-2 border-cyan-400"></span>
                            <span className="absolute z-10 right-0 bottom-0 w-5 h-5 border-r-2 border-b-2 border-cyan-400"></span>

                            {/* --- EXPANDING LINES ON HOVER --- */}

                            {/* TOP */}
                            <span className="absolute top-0 left-0 w-full h-[2px] bg-cyan-400 scale-x-0 origin-left transition-transform duration-500 group-hover:scale-x-100 z-0"></span>

                            {/* BOTTOM */}
                            <span className="absolute bottom-0 left-0 w-full h-[2px] bg-cyan-400 scale-x-0 origin-right transition-transform duration-500 group-hover:scale-x-100 z-0"></span>

                            {/* LEFT */}
                            <span className="absolute left-0 top-0 h-full w-[2px] bg-cyan-400 scale-y-0 origin-bottom transition-transform duration-500 group-hover:scale-y-100 z-0"></span>

                            {/* RIGHT */}
                            <span className="absolute right-0 top-0 h-full w-[2px] bg-cyan-400 scale-y-0 origin-top transition-transform duration-500 group-hover:scale-y-100 z-0"></span>
                        </button>
                    </div>

                    {/* ================= RIGHT SERVICES ================= */}
                    <div className="lg:col-span-8 grid md:grid-cols-2 gap-x-16 gap-y-14">

                        {services.map((service, index) => (
                            <div key={index} className="flex flex-col items-start group cursor-pointer">

                                {/* Icon */}
                                <div
                                    className={`
    w-[60px] h-[60px] flex items-center justify-center
    border mb-5 transition-transform duration-500 ease-out
    group-hover:rotate-45
    ${dark
                                            ? "border-cyan-400 text-cyan-400"
                                            : "border-indigo-500 text-indigo-500"}
  `}
                                >
                                    <div className="transition-transform duration-500 group-hover:-rotate-45">
                                        {service.icon}
                                    </div>
                                </div>

                                {/* Heading */}
                                <h4
                                    className={`text-lg font-semibold mb-3 ${dark ? "text-white" : "text-gray-900"
                                        }`}
                                >
                                    {service.title}
                                </h4>

                                {/* Paragraph */}
                                <p
                                    className={`text-sm leading-relaxed ${dark ? "text-gray-400" : "text-gray-600"
                                        }`}
                                >
                                    {service.desc}
                                </p>

                            </div>
                        ))}

                    </div>

                </div>
            </div>
        </section>
    );
}