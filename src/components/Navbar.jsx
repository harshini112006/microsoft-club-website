import { useState } from "react";
import { Link } from "react-router-dom";

function Navbar() {
  const [darkMode, setDarkMode] = useState(false);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);

    document.documentElement.classList.toggle("dark");
  };


  return (
    <nav className="flex justify-between items-center px-10 py-4 bg-white shadow-md dark:bg-gray-900">

      {/* Logo */}
      <h1 className="text-2xl font-bold">
        <span className="text-blue-500">Microsoft</span>{" "}
        <span className="text-green-500">Club</span>
      </h1>

      {/* Navigation Links */}
      <div className="flex items-center gap-8 font-medium">

        <Link
          to="/"
          className="hover:text-blue-500 transition"
        >
          Home
        </Link>

        <Link
          to="/team"
          className="hover:text-green-500 transition"
        >
          Team
        </Link>

        <Link
          to="/projects"
          className="hover:text-yellow-500 transition"
        >
          Projects
        </Link>

        <Link
          to="/contact"
          className="hover:text-red-500 transition"
        >
          Contact
        </Link>

        {/* Dark Mode Toggle */}
        <button
          onClick={toggleDarkMode}
          className="ml-4 px-3 py-1 rounded-lg bg-gray-200 dark:bg-gray-700 hover:scale-105 transition"
        >
          🌙
        </button>

      </div>
    </nav>
  );
}

export default Navbar;