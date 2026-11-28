import React from "react";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import { about, profile } from "../data/profile";

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <SectionHeading index="01" eyebrow="About me" title="Engineer by craft, problem-solver by nature" />

        <div className="about">
          <Reveal className="about__text">
            {about.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
            <div className="about__ctas">
              <a href={profile.resume} target="_blank" rel="noreferrer" className="btn btn--primary">
                <i className="fas fa-file-lines"></i> View Resume
              </a>
              <a href="#contact" className="btn btn--ghost">
                Let's talk <i className="fas fa-arrow-right"></i>
              </a>
            </div>
          </Reveal>

          <Reveal className="about__facts" delay={120}>
            {about.facts.map((f) => (
              <div key={f.label} className="fact card">
                <span className="fact__icon">
                  <i className={f.icon}></i>
                </span>
                <div>
                  <span className="fact__label">{f.label}</span>
                  <span className="fact__value">{f.value}</span>
                </div>
              </div>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
