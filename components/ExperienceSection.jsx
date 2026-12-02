import { experience } from "@/data/profile";
import { Section, StackLine } from "./ui";
import Reveal from "./Reveal";

const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-");

// "Dec 2024 – Present" → "2024–now", "Jan 2024 – Dec 2024" → "2024"
const shortYears = (period) => {
  const [start, end] = period.match(/\d{4}/g);
  if (/present/i.test(period)) return `${start}–now`;
  return start === end ? start : `${start}–${end}`;
};

const ExperienceSection = () => (
  <Section
    id="experience"
    number="01"
    title="Work"
    aside="Three years across a product company, a consultancy and a startup, in Milan and Monza."
    index={experience.map((job) => ({
      id: `work-${slug(job.company)}`,
      label: job.company,
      meta: shortYears(job.period),
    }))}
  >
    <ol>
      {experience.map((job) => (
        <li
          key={job.company}
          id={`work-${slug(job.company)}`}
          className="scroll-mt-8 border-b border-rule py-10 first:pt-0 last:border-b-0"
        >
          <Reveal>
            <p className="label">{job.period}</p>
            <h3 className="mt-2 font-serif text-3xl leading-tight md:text-4xl">{job.company}</h3>
            <p className="mt-1 text-muted">
              {job.role} · {job.team} · {job.location}
            </p>

            <ol className="mt-6 space-y-4">
              {job.highlights.map((h, i) => (
                <li key={h.text} className="grid grid-cols-[2rem_1fr] leading-relaxed">
                  <span className="pt-1 font-mono text-xs text-accent">{String(i + 1).padStart(2, "0")}</span>
                  <p>
                    {h.title && <span className="font-medium">{h.title}. </span>}
                    <span className={h.title ? "text-muted" : ""}>{h.text}</span>
                  </p>
                </li>
              ))}
            </ol>

            <div className="mt-6 pl-8">
              <StackLine items={job.stack} />
            </div>
          </Reveal>
        </li>
      ))}
    </ol>
  </Section>
);

export default ExperienceSection;
