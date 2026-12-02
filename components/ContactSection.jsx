import { profile } from "@/data/profile";
import Reveal from "./Reveal";
import RuleLine from "./RuleLine";

const ContactSection = () => (
  <section id="contact" className="scroll-mt-8 pb-24 md:pb-32">
    <RuleLine />
    <p className="label pt-6">№ 04</p>
    <Reveal>
      <h2 className="mt-6 font-serif text-6xl leading-[0.95] tracking-tight md:text-8xl lg:text-9xl">
        Let&apos;s talk<span className="text-accent">.</span>
      </h2>
      <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted">
        Open to full-stack and frontend roles in product teams. An opportunity, a question, or just hello: my inbox
        is open.
      </p>
      <a
        href={`mailto:${profile.email}`}
        className="mt-10 inline-block break-all font-serif text-3xl italic underline decoration-accent decoration-1 underline-offset-8 transition-colors hover:text-accent sm:text-5xl"
      >
        {profile.email}
      </a>
      <div className="mt-10 flex gap-8">
        <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="ink-link">
          LinkedIn ↗
        </a>
        <a href={profile.github} target="_blank" rel="noopener noreferrer" className="ink-link">
          GitHub ↗
        </a>
      </div>
    </Reveal>
  </section>
);

export default ContactSection;
