import { profile, skills, languages, education } from "@/data/profile";
import { Section } from "./ui";
import Reveal from "./Reveal";

// About + skills + education combined into one "reference" spread.
const AboutSection = () => (
  <Section id="about" number="03" title="About" aside={`Currently looking for ${profile.lookingFor.charAt(0).toLowerCase()}${profile.lookingFor.slice(1)}`}>
    <Reveal>
      <dl className="grid gap-x-10 sm:grid-cols-2">
        {skills.map((g) => (
          <div key={g.group} className="border-t border-rule py-5">
            <dt className="label">{g.group}</dt>
            <dd className="mt-2 leading-relaxed">{g.items.join(", ")}</dd>
          </div>
        ))}

        <div className="border-t border-rule py-5">
          <dt className="label">Education</dt>
          {education.map((e) => (
            <dd key={e.title} className="mt-2 leading-relaxed">
              {e.title}
              <span className="text-muted"> — {e.org}, {e.period}</span>
            </dd>
          ))}
        </div>

        <div className="border-t border-rule py-5">
          <dt className="label">Languages</dt>
          <dd className="mt-2 leading-relaxed">
            {languages.map((l, i) => (
              <span key={l.name}>
                {l.name} <span className="text-muted">({l.level})</span>
                {i < languages.length - 1 && ", "}
              </span>
            ))}
          </dd>
        </div>

        <div className="border-t border-rule py-5 sm:col-span-2">
          <dt className="label">Status</dt>
          <dd className="mt-2 leading-relaxed">{profile.availability.join(" · ")}</dd>
        </div>
      </dl>
    </Reveal>
  </Section>
);

export default AboutSection;
