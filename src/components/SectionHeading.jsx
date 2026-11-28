import React from "react";
import Reveal from "./Reveal";

export default function SectionHeading({ index, eyebrow, title, subtitle, align = "left" }) {
  return (
    <Reveal className={`section-heading section-heading--${align}`}>
      {eyebrow && (
        <span className="eyebrow">
          {index && <span className="eyebrow__num">{index}</span>}
          {eyebrow}
        </span>
      )}
      <h2 className="section-title">{title}</h2>
      {subtitle && <p className="section-subtitle">{subtitle}</p>}
    </Reveal>
  );
}
