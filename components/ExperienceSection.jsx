import { experience } from "@/data/profile";
import { Section, StackLine } from "./ui";
import Reveal from "./Reveal";

const ExperienceSection = () => (
  <Section
    id="experience"
    number="01"
    title="Work"
    aside="Three years across a product company, a consultancy and a startup, in Milan and Monza."
  >
    <ol>
      {experience.map((job) => (
        <li key={job.company} className="border-b border-rule py-10 first:pt-0 last:border-b-0">
          <Reveal>
            <div className="grid gap-2 sm:grid-cols-[9rem_1fr] sm:gap-8">
              <p className="label pt-2">{job.period}</p>
              <div>
                <h3 className="font-serif text-3xl leading-tight md:text-4xl">{job.company}</h3>
                <p className="mt-1 text-muted">
                  {job.role} · {job.team} · {job.location}
                </p>

                <ol className="mt-6 space-y-4">
                  {job.highlights.map((h, i) => (
                    <li key={h.text} className="grid grid-cols-[2rem_1fr] leading-relaxed">
                      <span className="font-mono text-xs text-accent pt-1">{String(i + 1).padStart(2, "0")}</span>
                      <p>
                        {h.title && <span className="font-medium">{h.title}. </span>}
                        <span className={h.title ? "text-muted" : ""}>{h.text}</span>
                      </p>
                    </li>
                  ))}
                </ol>

                <div className="mt-6">
                  <StackLine items={job.stack} />
                </div>
              </div>
            </div>
          </Reveal>
        </li>
      ))}
    </ol>
  </Section>
);

export default ExperienceSection;
