import { useEffect, useState } from "react";
import { useTheme } from "../context/ThemeContext";

const roles = [
    "Full Stack Developer.",
    "MERN Stack Developer.",
    "React Developer.",
    "Backend Engineer.",
    "API Developer."
];

export default function Hero() {
    const { dark } = useTheme();

    const [text, setText] = useState("");
    const [index, setIndex] = useState(0);
    const [subIndex, setSubIndex] = useState(0);
    const [reverse, setReverse] = useState(false);

    useEffect(() => {
        if (subIndex === roles[index].length + 1 && !reverse) {
            setTimeout(() => setReverse(true), 1000);
            return;
        }

        if (subIndex === 0 && reverse) {
            setReverse(false);
            setIndex((prev) => (prev + 1) % roles.length);
            return;
        }

        const timeout = setTimeout(() => {
            setSubIndex((prev) => prev + (reverse ? -1 : 1));
            setText(roles[index].substring(0, subIndex));
        }, reverse ? 60 : 120);

        return () => clearTimeout(timeout);
    }, [subIndex, index, reverse]);

    return (
        <section
            id="home"
            className="relative min-h-screen flex items-center justify-center overflow-hidden transition-colors duration-300"
            style={{
                backgroundColor: dark ? "#100028" : "#ffffff",
            }}
        >
            {/* Split Background */}
            <div className="absolute inset-0 pointer-events-none">
                <div
                    className="h-full w-1/2"
                    style={{
                        backgroundColor: dark ? "rgba(0,191,231,0.08)" : "rgba(79,70,229,0.1)",
                    }}
                ></div>
                <div
                    className="h-full w-1/2"
                    style={{
                        backgroundColor: dark ? "#212529" : "#ffffff",
                    }}
                ></div>
            </div>

            {/* Decorative shapes for dark theme */}
            {dark && (
                <>
                    {/* Top-left circle */}
                    <div
                        className="absolute top-10 left-10 rounded-full"
                        style={{
                            width: "100px",
                            height: "100px",
                            background: "radial-gradient(circle, #9d4edd, #6b21a8)",
                            opacity: 0.3,
                            filter: "blur(50px)",
                        }}
                    ></div>

                    {/* Bottom-right ellipse */}
                    <div
                        className="absolute bottom-20 right-10 rounded-full"
                        style={{
                            width: "180px",
                            height: "120px",
                            background: "radial-gradient(circle, #ec4899, #be185d)",
                            opacity: 0.25,
                            filter: "blur(60px)",
                        }}
                    ></div>

                    {/* Right-side polygon / triangle */}
                    <div
                        className="absolute bottom-32 right-32"
                        style={{
                            width: "0",
                            height: "0",
                            borderLeft: "60px solid transparent",
                            borderRight: "60px solid transparent",
                            borderBottom: "100px solid rgba(79,70,229,0.3)",
                            transform: "rotate(45deg)",
                            filter: "blur(20px)",
                        }}
                    ></div>

                    {/* Left-middle floating circle */}
                    <div
                        className="absolute top-1/2 left-0 transform -translate-y-1/2"
                        style={{
                            width: "80px",
                            height: "80px",
                            background: "radial-gradient(circle, #3b82f6, #06b6d4)",
                            opacity: 0.2,
                            filter: "blur(40px)",
                        }}
                    ></div>
                </>
            )}

            {/* Content */}
            <div
                className="relative z-10 text-center flex flex-col items-center justify-center px-10 py-6 animate-slide-up"
                style={{
                    animationFillMode: "forwards",
                }}
            >
                {/* Top-left vertical border */}
                <div
                    className="absolute top-0 left-[-30px]"
                    style={{
                        width: "2px",
                        height: "70px",
                        backgroundColor: dark ? "rgba(0,191,231,0.5)" : "#4f46e5",
                    }}
                ></div>
                {/* Top horizontal border */}
                <div
                    className="absolute top-0 left-[-30px]"
                    style={{
                        width: "70px",
                        height: "2px",
                        backgroundColor: dark ? "rgba(0,191,231,0.5)" : "#4f46e5",
                    }}
                ></div>

                {/* Bottom-right vertical border */}
                <div
                    className="absolute bottom-0 right-[-30px]"
                    style={{
                        width: "2px",
                        height: "70px",
                        backgroundColor: dark ? "rgba(0,191,231,0.5)" : "#4f46e5",
                    }}
                ></div>
                {/* Bottom horizontal border */}
                <div
                    className="absolute bottom-0 right-[-30px]"
                    style={{
                        width: "70px",
                        height: "2px",
                        backgroundColor: dark ? "rgba(0,191,231,0.5)" : "#4f46e5",
                    }}
                ></div>

                <p
                    className="tracking-[0.3em] text-md font-bold mb-3 transition-colors duration-300"
                    style={{ color: dark ? "#00bfe7" : "#4f46e5" }}
                >
                    HEY! I AM
                </p>

                <h1
                    className="text-4xl md:text-6xl font-bold mb-4 transition-colors duration-300"
                    style={{ color: dark ? "#ffffff" : "#000000" }}
                >
                    Swatita Ray Nayak
                </h1>

                <h2
                    className="text-xl md:text-3xl font-bold mt-8 transition-colors duration-300"
                    style={{ color: dark ? "#e5e7eb" : "#1f2937" }}
                >
                    I'm a{" "}
                    <span
                        className="font-semibold border-r-2 pr-1 underline opacity-100 transition-colors duration-300"
                        style={{
                            color: dark ? "#00bfe7" : "#4f46e5",
                            borderColor: dark ? "#00bfe7" : "#4f46e5",
                        }}
                    >
                        {text}
                    </span>
                </h2>
            </div>

            {/* Tailwind animation */}
            <style>
                {`
      @keyframes slide-up {
        0% {
          transform: translateY(50px);
          opacity: 0;
        }
        100% {
          transform: translateY(0);
          opacity: 1;
        }
      }
      .animate-slide-up {
        animation: slide-up 1s ease-out;
      }
    `}
            </style>
        </section>
    );
}