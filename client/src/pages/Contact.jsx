import React from "react";
import { useTheme } from "../context/ThemeContext";
import {
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaPaperPlane,
  FaGlobe,
} from "react-icons/fa";

export default function Contact() {
  const { dark } = useTheme();

  return (
    <section
      id="contact"
      className="relative py-24 transition-colors duration-500 overflow-hidden"
      style={{
        backgroundColor: dark ? "#100028" : "#ffffff",
      }}
    >
      {/* Glow Background (dark mode) */}
      {dark && (
        <>
          <div className="absolute top-20 left-10 w-80 h-80 bg-purple-600/20 blur-[140px] rounded-full" />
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
            Contact Me
          </h2>

          <p
            className={`mt-4 ${dark ? "text-gray-400" : "text-gray-500"
              }`}
          >
            Far far away, behind the word mountains, far from the countries
            Vokalia and Consonantia
          </p>
        </div>

        {/* Contact Info */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {[
            {
              icon: <FaMapMarkerAlt />,
              title: "Address",
              text: "198 West 21th Street, Suite 721 New York NY 10016",
            },
            {
              icon: <FaPhoneAlt />,
              title: "Phone",
              text: "+1 235 2355 98",
            },
            {
              icon: <FaPaperPlane />,
              title: "Email",
              text: "info@yoursite.com",
            },
            {
              icon: <FaGlobe />,
              title: "Website",
              text: "yoursite.com",
            },
          ].map((item, i) => (
            <div
              key={i}
              className={`
    group relative text-center p-8 rounded-xl
    transition-all duration-500
    hover:-translate-y-3 hover:scale-[1.02]
    overflow-hidden
    ${dark
                  ? "bg-white/5 border border-white/10 backdrop-blur-xl"
                  : "bg-white border border-gray-200 shadow-md"
                }
  `}
            >
              {/* Cyan Glow Background */}
              <div
                className="
      absolute inset-0 opacity-0
      group-hover:opacity-100
      transition duration-500
      bg-gradient-to-br
      from-cyan-400/15 via-transparent to-cyan-300/10
    "
              ></div>

              {/* Icon Glow Circle */}
              <div className="relative z-10 flex justify-center mb-4">
                <div
                  className="
        relative flex items-center justify-center
        w-14 h-14 rounded-full
        transition-all duration-500
        group-hover:scale-110 group-hover:rotate-6
        bg-cyan-400/10
      "
                >
                  <span className="text-cyan-400 text-2xl">
                    {item.icon}
                  </span>

                  {/* Pulse Ring */}
                  <span
                    className="
          absolute inset-0 rounded-full
          border border-cyan-400/40
          scale-75 opacity-0
          group-hover:scale-125 group-hover:opacity-100
          transition-all duration-500
        "
                  ></span>
                </div>
              </div>

              {/* Text */}
              <h3
                className={`font-semibold mb-2 ${dark ? "text-white" : "text-gray-900"
                  }`}
              >
                {item.title}
              </h3>

              <p className={dark ? "text-gray-400" : "text-gray-500"}>
                {item.text}
              </p>
            </div>
          ))}
        </div>

        {/* Form + Image */}
        <div className="grid md:grid-cols-2 overflow-hidden">
          {/* Contact Form */}
          <div
            className={`p-8 md:p-12 ${dark ? "bg-white/5 border border-white/10" : "bg-gray-50"
              }`}
          >
            <form className="space-y-5">
              <input
                type="text"
                placeholder="Your Name"
                className={`w-full p-4 rounded-lg outline-none ${dark
                  ? "bg-black/30 text-white border border-white/10"
                  : "bg-white border border-gray-300"
                  }`}
              />

              <input
                type="email"
                placeholder="Your Email"
                className={`w-full p-4 rounded-lg outline-none ${dark
                  ? "bg-black/30 text-white border border-white/10"
                  : "bg-white border border-gray-300"
                  }`}
              />

              <input
                type="text"
                placeholder="Subject"
                className={`w-full p-4 rounded-lg outline-none ${dark
                  ? "bg-black/30 text-white border border-white/10"
                  : "bg-white border border-gray-300"
                  }`}
              />

              <textarea
                rows="6"
                placeholder="Message"
                className={`w-full p-4 rounded-lg outline-none ${dark
                  ? "bg-black/30 text-white border border-white/10"
                  : "bg-white border border-gray-300"
                  }`}
              />

              <button
                type="submit"
                className="bg-cyan-400 hover:bg-indigo-600 text-white font-medium px-8 py-4 transition"
              >
                Send Message
              </button>
            </form>
          </div>

          {/* Image Side */}
          <div className="hidden md:block">
            <img
              src="https://picsum.photos/800/700"
              alt="contact"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}