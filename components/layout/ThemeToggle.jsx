// components/layout/ThemeToggle.jsx
"use client";
import { useEffect, useState } from "react";
import { FaMoon, FaSun } from "react-icons/fa6";

export default function ThemeToggle() {
  const [theme, setTheme] = useState("light");

  // On first load read the saved theme (the inline script in layout.js already applied it)
  useEffect(() => {
    setTheme(localStorage.getItem("theme") || "light");
  }, []);

  const toggle = () => {
    const next = theme === "light" ? "dark" : "light";
    setTheme(next);
    localStorage.setItem("theme", next); // remember the choice
    document.documentElement.setAttribute("data-theme", next); // DaisyUI reads this attribute
  };

  return (
    <button onClick={toggle} className="btn btn-ghost btn-circle" aria-label="Toggle theme">
      {theme === "light" ? <FaMoon /> : <FaSun />}
    </button>
  );
}