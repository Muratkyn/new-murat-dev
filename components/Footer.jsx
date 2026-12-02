import { profile } from "@/data/profile";

// Colophon, as at the back of a printed book.
const Footer = () => (
  <footer className="label flex flex-col gap-2 border-t border-ink py-6 sm:flex-row sm:justify-between">
    <span>
      © {new Date().getFullYear()} {profile.name}
    </span>
    <span>Set in Instrument Serif, Instrument Sans &amp; IBM Plex Mono · Built with Next.js</span>
  </footer>
);

export default Footer;
