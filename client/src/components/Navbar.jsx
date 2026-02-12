import { useTheme } from "../context/ThemeContext";

export default function Navbar() {
  const { dark, setDark } = useTheme();

  return (
    <nav
      className="absolute top-0 left-0 w-full z-20 transition-colors duration-300"
    >
      <div className="max-w-6xl mx-auto px-22 py-6 flex justify-between items-center">

        {/* Brand */}
        <div
          className="-ml-10 font-bold flex items-center transition-colors duration-300"
          style={{
            fontSize: "26px",
            color: dark ? "#00bfe7" : "#000000",
          }}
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
            {["Home", "About", "Resume", "Services", "Projects", "My Blog", "Contact"].map((item) => (
              <li
                key={item}
                className="cursor-pointer transition-colors duration-200"
                style={{
                  color: dark ? "#ffffff" : "#374151",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = dark ? "#00bfe7" : "#2563eb";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = dark ? "#ffffff" : "#374151";
                }}
              >
                {item}
              </li>
            ))}
          </ul>
          <div>
            {/* Theme Toggle (Moved Right) */}
            <button
              onClick={() => setDark(!dark)}
              className="ml-auto w-10 h-10 flex items-center justify-center border transition-transform duration-300 hover:rotate-45"
              style={{
                borderColor: dark ? "#00bfe7" : "#4f46e5",
                color: dark ? "#00bfe7" : "#4f46e5",
              }}
              title="Toggle theme"
            >
              <span className="block transform transition-transform duration-300 hover:-rotate-45">
                {dark ? "☀️" : "🌙"}
              </span>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}