import React from "react";
import { techStack } from "../data/profile";

// Infinite, seamless logo strip (the list is rendered twice and shifted by 50%).
export default function TechMarquee() {
  const items = [...techStack, ...techStack];
  return (
    <section className="marquee" aria-label="Technologies I work with">
      <div className="marquee__track">
        {items.map((t, i) => (
          <span key={`${t.label}-${i}`} className="marquee__item" aria-hidden={i >= techStack.length}>
            <i className={t.icon}></i> {t.label}
          </span>
        ))}
      </div>
    </section>
  );
}
