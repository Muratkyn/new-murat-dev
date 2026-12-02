// Numbered section with a hairline rule and a left margin column, like a magazine spread.
export const Section = ({ id, number, title, aside, children }) => (
  <section id={id} className="scroll-mt-8 border-t border-ink pt-6 pb-24 md:pb-32">
    <div className="grid gap-8 md:grid-cols-12">
      <header className="md:col-span-3">
        <p className="label">№ {number}</p>
        <h2 className="mt-2 font-serif text-4xl leading-none md:text-5xl">{title}</h2>
        {aside && <p className="mt-4 max-w-[16rem] text-sm leading-relaxed text-muted">{aside}</p>}
      </header>
      <div className="md:col-span-9">{children}</div>
    </div>
  </section>
);

// Plain slash-separated list instead of pill chips.
export const StackLine = ({ items }) => (
  <p className="font-mono text-xs leading-relaxed text-muted">{items.join(" / ")}</p>
);
