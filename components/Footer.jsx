import { profile } from "@/data/profile";

// Colophon, as at the back of a printed book.
const Footer = () => (
  <footer className="label flex flex-col gap-2 border-t border-ink py-6 sm:flex-row sm:justify-between">
    <span>
      © 2023–{new Date().getFullYear()} {profile.name}
    </span>
    <span>Designed &amp; built by {profile.name}</span>
  </footer>
);

export default Footer;
