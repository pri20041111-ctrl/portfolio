import type { ReactNode } from "react";

export function SectionHeading({ eyebrow, title, intro, align = "left" }: { eyebrow: string; title: ReactNode; intro?: string; align?: "left" | "center" }) {
  return <div className={`section-heading section-heading-${align}`} data-reveal>
    <p className="eyebrow">{eyebrow}</p>
    <h2>{title}</h2>
    {intro && <p className="section-intro">{intro}</p>}
  </div>;
}
