import React from "react";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import { achievements, interests } from "../data/profile";

export default function Achievements() {
  return (
    <section id="achievements" className="section section--alt">
      <div className="container">
        <SectionHeading index="06" eyebrow="Beyond the code" title="Achievements & certifications" />

        <div className="achievements-grid">
          {achievements.map((a, i) => (
            <Reveal key={a.title} as="article" className="card achievement-card" delay={i * 90}>
              <span className="achievement-card__icon">
                <i className={a.icon}></i>
              </span>
              <h3>{a.title}</h3>
              <span className="achievement-card__org">{a.org}</span>
              <p>{a.description}</p>
            </Reveal>
          ))}
        </div>

        <div className="interests">
          <Reveal>
            <h3 className="interests__title">When I'm not coding</h3>
            <p className="interests__subtitle">The interests that keep me grounded and inspired.</p>
          </Reveal>
          <div className="interests__grid">
            {interests.map((it, i) => (
              <Reveal key={it.title} as="article" className="card interest-card" delay={i * 80}>
                <span className="interest-card__icon">
                  <i className={it.icon}></i>
                </span>
                <div>
                  <h4>{it.title}</h4>
                  <p>{it.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
