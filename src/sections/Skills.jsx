import React from "react";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import { skillGroups } from "../data/profile";

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <SectionHeading
          index="03"
          eyebrow="Skills"
          title="Tools & technologies I work with"
          subtitle="From core CS fundamentals to containerised evaluation infrastructure."
        />

        <div className="skills-grid">
          {skillGroups.map((group, i) => (
            <Reveal key={group.title} className="card skill-card" delay={(i % 3) * 90}>
              <div className="skill-card__head">
                <span className="skill-card__icon">
                  <i className={group.icon}></i>
                </span>
                <h3>{group.title}</h3>
              </div>
              <div className="tag-list">
                {group.skills.map((s) => (
                  <span key={s} className="tag">
                    {s}
                  </span>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
