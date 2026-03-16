import {
  FaDesktop,
  FaServer,
  FaDatabase,
  FaTools,
  FaCodeBranch,
  FaCloudUploadAlt,
  FaCogs
} from "react-icons/fa";
import { useTheme } from "../context/ThemeContext"; // adjust path if needed

const stats = [
  {
    icon: <FaDesktop className="text-3xl text-cyan-400" />,
    label: "Frontend",
    description: "HTML5, CSS3, JavaScript (ES6+), React.js, Next.js, Bootstrap, Tailwind CSS, React Redux, Socket.io, Canva, Figma",
  },
  {
    icon: <FaServer className="text-3xl text-cyan-400" />,
    label: "Backend",
    description: "C, Core Java, Node.js, Express.js, RabbitMQ, MQTT, Stripe Payment, PayPal Payment",
  },
  {
    icon: <FaDatabase className="text-3xl text-cyan-400" />,
    label: "Database",
    description: "MySQL, PostgreSQL, MongoDB, DBeaver",
  },
  {
    icon: <FaTools className="text-3xl text-cyan-400" />,
    label: "API & Tools",
    description: "RESTful APIs, Postman, Apidog",
  },
  {
    icon: <FaCodeBranch className="text-3xl text-cyan-400" />,
    label: "Version Control",
    description: "Git, GitHub, GitLab",
  },
  {
    icon: <FaCloudUploadAlt className="text-3xl text-cyan-400" />,
    label: "Architecture & Deployment",
    description: "Microservices Architecture, Docker Containers, Docker Image",
  },
  {
    icon: <FaCogs className="text-3xl text-cyan-400" />,
    label: "Other Tools",
    description: "VS Code, Eclipse",
  },
];

export default function TechStack() {
  const { dark } = useTheme(); // same theme logic as About page

  return (
    <section
      id="skills"
      className="relative py-28 flex justify-center items-center transition-colors duration-500 mt-32 mb-36"
      style={{
        backgroundColor: dark ? "#100028" : "#ffffff",
      }}
    >
      <div className="flex flex-col items-center">

        {/* TOP ROW – 4 BOXES */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-28">
          {stats.slice(0, 4).map((stat, index) => (
            <div key={index} className="group relative flex justify-center items-center">

              {/* Outline */}
              <div
                className={`absolute w-[350px] h-[350px] rotate-45 border z-0 ${dark ? "border-white/15" : "border-gray-300"
                  }`}
              ></div>
              {index === 0 && (
                <div className="absolute left-[-100px] w-[200px] h-[400px] bg-[#100028] z-0"></div>
              )}

              {/* Hide RIGHT side for fourth box */}
              {index === 3 && (
                <div className="absolute right-[-100px] w-[200px] h-[400px] bg-[#100028] z-0"></div>
              )}

              {/* Inner diamond */}
              <div
                className={`relative z-10 w-60 h-60 flex items-center justify-center rotate-45 transition-all duration-500 ease-out
  hover:scale-105 hover:-translate-y-2
  hover:shadow-[0_0_35px_rgba(34,211,238,0.35)] ${dark ? "bg-[#1b0a45]" : "bg-gray-100"
                  }`}
              >
                <span className="absolute inset-2 border border-cyan-400/0 
                     group-hover:border-cyan-400/70
                     transition-all duration-300"></span>

                <div className="flex flex-col items-center -rotate-45 text-center px-4">
                  {stat.icon}
                  <span className={`text-lg font-bold mt-3 ${dark ? "text-white" : "text-gray-900"}`}>
                    {stat.label}
                  </span>
                  <span className={`text-gray-400 text-sm font-medium mt-2 ${dark ? "text-gray-300" : "text-gray-600"}`}>
                    {stat.description}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* BOTTOM ROW – 3 BOXES (CENTERED + SLIGHTLY DOWN) */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-28 mt-20">
          {stats.slice(4, 7).map((stat, index) => (
            <div key={index} className="group relative flex justify-center items-center">

              {/* Outline */}
              <div
                className={`absolute w-[350px] h-[350px] rotate-45 border z-0 ${dark ? "border-white/15" : "border-gray-300"
                  }`}
              ></div>

              {index === 0 && (
                <div className="absolute left-[-280px] w-[200px] h-[400px] bg-[#100028] z-0"></div>
              )}

              {/* Hide RIGHT side for fourth box */}
              {index === 3 && (
                <div className="absolute right-[-200px] w-[200px] h-[400px] bg-[#100028] z-0"></div>
              )}

              {/* Inner diamond */}
              <div
                className={`relative z-10 w-60 h-60 flex items-center justify-center rotate-45 transition-all duration-500 ease-out
  hover:scale-105 hover:-translate-y-2
  hover:shadow-[0_0_35px_rgba(34,211,238,0.35)] ${dark ? "bg-[#1b0a45]" : "bg-gray-100"
                  }`}
              >
                <span className="absolute inset-2 border border-cyan-400/0  
                     group-hover:border-cyan-400/70
                     transition-all duration-300"></span>

                <div className="flex flex-col items-center -rotate-45 text-center px-4">
                  {stat.icon}
                  <span className={`text-lg font-bold mt-3 ${dark ? "text-white" : "text-gray-900"}`}>
                    {stat.label}
                  </span>
                  <span className={`text-gray-300 text-sm font-medium mt-2 ${dark ? "text-gray-300" : "text-gray-600"}`}>
                    {stat.description}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
