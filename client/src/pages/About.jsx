import { useTheme } from "../context/ThemeContext"; // same theme context as Hero

export default function About() {
    const { dark } = useTheme(); // use same dark/light theme

    return (
        <section
            id="about"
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
                            <img
                                src="/profile.jpg"
                                alt="Profile"
                                className="absolute inset-0 w-full h-full object-cover"
                            />

                            <div
                                className={`absolute inset-0 rounded-2xl ${dark ? "bg-black/30" : "bg-white/20"}`}
                            ></div>
                        </div>
                    </div>
                    {/* Right Content */}
                    <div className="md:w-1/2 md:px-4">
                        <div className="space-y-6">
                            {/* Background title */}
                            <h2 className="text-3xl md:text-4xl font-bold text-white relative inline-block">
                                About Me
                                <span className="absolute left-0 -bottom-2 w-20 h-[2px] bg-cyan-400"></span>
                            </h2>

                            <p className="text-base md:text-md leading-relaxed text-gray-300">
                                I’m a dedicated MERN Stack Developer passionate about creating dynamic and
                                responsive web applications. I specialize in developing full-stack solutions
                                using MongoDB, Express.js, React, and Node.js, focusing on clean architecture,
                                intuitive UI, and optimized performance. I love solving real-world problems
                                through code and continuously improving my skills to build meaningful digital
                                experiences.
                            </p>

                            <ul className="about-info mt-4 space-y-2 text-gray-300">
                                <li className="flex justify-between border-b border-gray-700/30 py-1">
                                    <span className="font-semibold">Name:</span>{" "}
                                    <span>Swatita Ray Nayak</span>
                                </li>
                                <li className="flex justify-between border-b border-gray-700/30 py-1">
                                    <span className="font-semibold">Date of birth:</span>{" "}
                                    <span>November 06, 2001</span>
                                </li>
                                <li className="flex justify-between border-b border-gray-700/30 py-1">
                                    <span className="font-semibold">Address:</span>{" "}
                                    <span>Bhubaneswar, Odisha, India</span>
                                </li>
                                <li className="flex justify-between border-b border-gray-700/30 py-1">
                                    <span className="font-semibold">Email:</span>{" "}
                                    <span>swatitaraynayak2001@gmail.com</span>
                                </li>
                                <li className="flex justify-between py-1">
                                    <span className="font-semibold">Phone:</span>{" "}
                                    <span>+91-7205231746</span>
                                </li>
                            </ul>

                            {/* Counter & CV Button */}
                            <div className="flex flex-col md:flex-row md:items-center mt-6 space-y-4 md:space-y-0 md:space-x-6">

                                <a
                                    href="/files/CV_Ronaldo.pdf"
                                    download
                                    className="px-6 py-3 bg-cyan-400 text-white font-semibold hover:scale-105 transition-transform shadow-lg"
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