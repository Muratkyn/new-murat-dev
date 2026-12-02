import SectionIndex from "./SectionIndex";
import RuleLine from "./RuleLine";

// Numbered section with a hairline rule and a sticky left margin, like a magazine spread.
// Pass `index` ([{ id, label, meta }]) to show a section table of contents in the margin.
export const Section = ({ id, number, title, aside, index, children }) => (
  <section id={id} className="scroll-mt-8 pb-24 md:pb-32">
    <RuleLine />
    <div className="grid gap-8 pt-6 md:grid-cols-12">
      <header className="md:col-span-3">
        <div className="md:sticky md:top-8">
          <p className="label">№ {number}</p>
          <h2 className="mt-2 font-serif text-4xl leading-none md:text-5xl">{title}</h2>
          {aside && <p className="mt-4 max-w-[16rem] text-sm leading-relaxed text-muted">{aside}</p>}
          {index && <SectionIndex items={index} />}
        </div>
      </header>
      <div className="md:col-span-9">{children}</div>
    </div>
  </section>
);

// Plain slash-separated list instead of pill chips.
export const StackLine = ({ items }) => (
  <p className="font-mono text-xs leading-relaxed text-muted">{items.join(" / ")}</p>
);
