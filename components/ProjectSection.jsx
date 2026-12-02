import { featuredProject as p } from "@/data/profile";
import { Section, StackLine } from "./ui";
import Reveal from "./Reveal";

const ProjectSection = () => (
  <Section
    id="projects"
    number="02"
    title="Projects"
    aside="An AI product I'm co-building with a team of three."
  >
    <Reveal>
      <article>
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
  </Section>
);

export default ProjectSection;
