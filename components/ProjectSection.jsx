import Image from "next/image";
import { featuredProject as p, earlierProjects } from "@/data/profile";
import { Section, StackLine } from "./ui";
import Reveal from "./Reveal";

const ProjectSection = () => (
  <Section
    id="projects"
    number="02"
    title="Projects"
    aside="A current product, and the archive of what I built while learning."
    index={[
      { id: "project-tyana", label: p.name, meta: p.year },
      { id: "project-archive", label: "Archive", meta: `${earlierProjects.length} projects` },
    ]}
  >
    {/* Feature story */}
    <Reveal>
      <article id="project-tyana" className="scroll-mt-8">
        <p className="label text-accent">Feature · {p.year}</p>
        <h3 className="mt-3 font-serif text-5xl leading-none md:text-7xl">
          {p.name}, <em>{p.tagline}</em>
        </h3>
        <p className="mt-4 text-muted">{p.role}</p>

        <div className="mt-8 gap-10 leading-relaxed md:columns-2">
          <p className="first-letter:float-left first-letter:mr-2 first-letter:font-serif first-letter:text-6xl first-letter:leading-[0.85] first-letter:text-accent">
            {p.description}
          </p>
          {p.highlights.map((h) => (
            <p key={h} className="mt-4 break-inside-avoid">
              {h}
            </p>
          ))}
        </div>

        <div className="mt-8 border-t border-rule pt-4">
          <StackLine items={p.stack} />
        </div>
      </article>
    </Reveal>

    {/* Archive */}
    <div id="project-archive" className="mt-20 scroll-mt-8">
      <p className="label border-b border-ink pb-2">Archive</p>
      <ul>
        {earlierProjects.map((proj, i) => (
          <li key={proj.title} className="border-b border-rule">
            <a
              href={proj.gitUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group grid grid-cols-[2rem_1fr_auto] items-center gap-4 py-4 sm:grid-cols-[2rem_6rem_1fr_auto]"
            >
              <span className="font-mono text-xs text-muted">{String(i + 1).padStart(2, "0")}</span>
              <span className="relative hidden aspect-[16/10] overflow-hidden border border-rule sm:block">
                <Image
                  src={proj.image}
                  alt=""
                  fill
                  sizes="96px"
                  className="object-cover grayscale transition duration-500 group-hover:grayscale-0"
                />
              </span>
              <span>
                <span className="font-serif text-2xl transition-colors group-hover:text-accent">{proj.title}</span>
                <span className="ml-3 text-sm text-muted">{proj.description}</span>
                <span className="mt-1 block">
                  <StackLine items={proj.stack} />
                </span>
              </span>
              <span className="text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent">
                ↗
              </span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  </Section>
);

export default ProjectSection;
