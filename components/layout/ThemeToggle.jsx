// components/layout/ThemeToggle.jsx
"use client";
import { useSyncExternalStore } from "react";
import { FaMoon, FaSun } from "react-icons/fa6";

// Components that want to know about theme changes register here
const listeners = new Set();

const subscribe = (callback) => {
  listeners.add(callback);
  window.addEventListener("storage", callback); // also update if another tab changes the theme
  return () => {
    listeners.delete(callback);
    window.removeEventListener("storage", callback);
  };
};

// What the browser currently has saved (client side)
const getSnapshot = () => localStorage.getItem("theme") || "light";

// What the server renders (the server has no localStorage)
const getServerSnapshot = () => "light";

export default function ThemeToggle() {
  // React reads the theme from localStorage without any setState inside an effect
  const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const toggle = () => {
    const next = theme === "light" ? "dark" : "light";
    localStorage.setItem("theme", next); // remember the choice
    document.documentElement.setAttribute("data-theme", next); // DaisyUI reads this attribute
    listeners.forEach((callback) => callback()); // tell React the theme changed
  };

  return (
    <button onClick={toggle} className="btn btn-ghost btn-circle" aria-label="Toggle theme">
      {theme === "light" ? <FaMoon /> : <FaSun />}
    </button>
  );
}