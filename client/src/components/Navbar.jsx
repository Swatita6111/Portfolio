import { useTheme } from "../context/ThemeContext";

export default function Navbar() {
  const { dark, setDark } = useTheme();
  const navItems = [
    { name: "Home", id: "home" },
    { name: "About", id: "about" },
    { name: "Skills", id: "skills" },
    { name: "Resume", id: "resume" },
    { name: "Services", id: "services" },
    { name: "Projects", id: "projects" },
    { name: "Contact", id: "contact" },
  ];

  const scrollToSection = (id) => {
    const section = document.getElementById(id);

    if (section) {
      section.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  return (
    <nav
      className="fixed top-0 left-0 w-full z-50 transition-all duration-300 backdrop-blur-md border-b
  shadow-sm" style={{
        borderColor: dark
          ? "rgba(255,255,255,0.15)"   // stronger border in dark mode
          : "rgba(0,0,0,0.08)",
        backgroundColor: dark
          ? "rgba(11,17,32,0.85)"
          : "rgba(255,255,255,0.85)",
        boxShadow: dark
          ? "0 2px 10px rgba(0,0,0,0.6)"   // visible shadow for dark theme
          : "0 2px 10px rgba(0,0,0,0.05)",
      }}
    >
      <div className="max-w-6xl mx-auto px-22 py-6 flex justify-between items-center">

        {/* Brand */}
        <div
          className="-ml-10 font-bold flex items-center transition-colors duration-300"
          style={{
            fontSize: "26px",
            color: dark ? "#00bfe7" : "#000000",
          }}
          onClick={() => scrollToSection("home")}
        >
          <span
            className="inline-flex items-center justify-center w-10 h-10 rounded-full text-white"
            style={{
              backgroundColor: dark ? "#00bfe7" : "#4f46e5",
            }}
          >
            S
          </span>
          <span
            className="-ml-2.5 tracking-wide transition-colors duration-300"
            style={{ color: dark ? "#ffffff" : "#000000" }}
          >
            watita
          </span>
        </div>

        {/* Links */}
        <div className="flex items-center gap-10">
          <ul
            className="hidden md:flex gap-9 font-medium"
            style={{
              fontSize: "16px",
              color: dark ? "#ffffff" : "#374151",
            }}
          >
            {navItems.map((item) => (
              <li
                key={item.id}
                className="cursor-pointer transition-colors duration-200"
                onClick={() => scrollToSection(item.id)}
                style={{
                  color: dark ? "#ffffff" : "#374151",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = dark
                    ? "#00bfe7"
                    : "#2563eb";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = dark
                    ? "#ffffff"
                    : "#374151";
                }}
              >
                {item.name}
              </li>
            ))}
          </ul>
          <div>
            {/* Theme Toggle (Moved Right) */}
            <button
              onClick={() => setDark(!dark)}
              className="ml-auto group cursor-pointer"
              title="Toggle theme"
            >
              {/* Rotating outline box */}
              <div
                className="
      w-10 h-10
      flex items-center justify-center
      border
      transition-transform duration-500 ease-out
      group-hover:rotate-45
    "
                style={{
                  borderColor: dark ? "#00bfe7" : "#4f46e5",
                  color: dark ? "#00bfe7" : "#4f46e5",
                }}
              >
                {/* Counter rotate icon */}
                <span className="transition-transform duration-500 group-hover:-rotate-45">
                  {dark ? "☀️" : "🌙"}
                </span>
              </div>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}