import { profile } from "@/data/profile";
import ThemeToggle from "./ThemeToggle";

const links = [
  { title: "Work", path: "#experience" },
  { title: "Projects", path: "#projects" },
  { title: "About", path: "#about" },
  { title: "Contact", path: "#contact" },
];

const month = new Date().toLocaleString("en-GB", { month: "long", year: "numeric" });

// Newspaper-style masthead rather than a floating nav bar.
const Navbar = () => (
  <header className="pt-6">
    <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-3 border-b border-ink pb-3">
      <a href="/" className="font-serif text-2xl leading-none">
        Murat.dev
      </a>
      <nav>
        <ul className="flex gap-4 text-sm sm:gap-7">
          {links.map((l) => (
            <li key={l.path}>
              <a href={l.path} className="ink-link">
                {l.title}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </div>
    <div className="label flex justify-between border-b border-rule py-2">
      <span>Portfolio · Full-stack engineering</span>
      <span className="hidden sm:inline">{profile.location}</span>
      <span className="flex gap-5">
        <span className="hidden sm:inline">{month}</span>
        <ThemeToggle />
      </span>
    </div>
  </header>
);

export default Navbar;
