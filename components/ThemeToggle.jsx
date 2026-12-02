"use client";
import { useEffect, useState } from "react";

const ThemeToggle = () => {
  const [dark, setDark] = useState(null);

  useEffect(() => {
    setDark(document.documentElement.classList.contains("dark"));
  }, []);

  const toggle = () => {
    const next = !dark;
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("theme", next ? "dark" : "light");
    setDark(next);
  };

  return (
    <button
      onClick={toggle}
      className="label ink-link hover:text-ink"
      aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
    >
      {/* Render nothing until mounted so server and client markup match */}
      {dark === null ? " " : dark ? "Light ☼" : "Dark ☾"}
    </button>
  );
};

export default ThemeToggle;
