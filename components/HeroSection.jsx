import Image from "next/image";
import { profile, stats } from "@/data/profile";
import Reveal from "./Reveal";

const HeroSection = () => (
  <section className="grid gap-10 pt-16 pb-24 md:grid-cols-12 md:pt-24 md:pb-32">
    <Reveal immediate className="md:col-span-8">
      <p className="label">
        <span className="mr-2 inline-block h-2 w-2 rounded-full bg-accent align-middle" />
        Open to new roles · {profile.availability[2]}
      </p>
      <h1 className="mt-6 font-serif text-[3.4rem] leading-[0.98] tracking-tight sm:text-7xl lg:text-[6.5rem]">
        {profile.name},
        <br />
        <em className="text-accent">full-stack engineer.</em>
      </h1>
      <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted">{profile.summary}</p>
      <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
        <a
          href={`mailto:${profile.email}`}
          className="bg-ink px-6 py-3 text-paper transition-colors hover:bg-accent"
        >
          Write to me →
        </a>
        <a href={profile.github} target="_blank" rel="noopener noreferrer" className="ink-link">
          GitHub ↗
        </a>
        <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="ink-link">
          LinkedIn ↗
        </a>
      </div>
    </Reveal>

    <Reveal immediate delay={0.15} className="md:col-span-4 md:pt-2">
      <figure>
        <div className="relative aspect-[4/5] overflow-hidden border border-ink">
          <Image
            src="/images/mk.png"
            alt={profile.name}
            fill
            priority
            sizes="(min-width: 768px) 33vw, 100vw"
            className="object-cover object-top mix-blend-multiply dark:mix-blend-normal dark:brightness-90"
          />
        </div>
        <figcaption className="label mt-2">Fig. 1 — {profile.name}, {profile.location.split(",")[0]}</figcaption>
      </figure>

      <dl className="mt-8 divide-y divide-rule border-y border-rule">
        {stats.map((s) => (
          <div key={s.label} className="flex items-baseline gap-4 py-3">
            <dt className="w-20 shrink-0 font-serif text-3xl">{s.value}</dt>
            <dd className="text-sm leading-snug text-muted">{s.label}</dd>
          </div>
        ))}
      </dl>
    </Reveal>
  </section>
);

export default HeroSection;
