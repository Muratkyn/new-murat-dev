"use client";

// The label is chosen by CSS from the `dark` class, which the inline script in
// layout.js sets before first paint. So it's right from the first frame, with no
// state to wait for and no pop-in after hydration.
const ThemeToggle = () => {
  const toggle = () => {
    const next = !document.documentElement.classList.contains("dark");
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("theme", next ? "dark" : "light");
  };

  return (
    <button onClick={toggle} className="label ink-link hover:text-ink">
      <span className="dark:hidden">
        Dark ☾<span className="sr-only"> — switch to dark mode</span>
      </span>
      <span className="hidden dark:inline">
        Light ☼<span className="sr-only"> — switch to light mode</span>
      </span>
    </button>
  );
};

export default ThemeToggle;
