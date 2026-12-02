"use client";
import { useEffect, useState } from "react";

// Table of contents for one section, shown in the sticky left margin.
// Highlights whichever entry is currently in the middle of the screen.
const SectionIndex = ({ items }) => {
  const [active, setActive] = useState(items[0]?.id);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id));
      },
      // A thin band across the middle of the viewport decides what's "current".
      { rootMargin: "-45% 0px -50% 0px" }
    );
    items.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [items]);

  return (
    <ol className="mt-8 hidden border-t border-rule md:block">
      {items.map((item) => {
        const isActive = item.id === active;
        return (
          <li key={item.id} className="border-b border-rule">
            <a
              href={`#${item.id}`}
              className={`flex items-baseline gap-3 py-2.5 text-sm transition-colors ${
                isActive ? "text-ink" : "text-muted hover:text-ink"
              }`}
            >
              <span
                className={`h-1.5 w-1.5 shrink-0 translate-y-[-1px] rounded-full transition-colors ${
                  isActive ? "bg-accent" : "bg-rule"
                }`}
              />
              <span className="flex-1">{item.label}</span>
              {item.meta && <span className="font-mono text-[11px] text-muted">{item.meta}</span>}
            </a>
          </li>
        );
      })}
    </ol>
  );
};

export default SectionIndex;
