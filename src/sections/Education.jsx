import React from "react";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import { education } from "../data/profile";

export default function Education() {
  return (
    <section id="education" className="section">
      <div className="container">
        <SectionHeading index="05" eyebrow="Education" title="Academic background" />

        <div className="edu-grid">
          {education.map((edu, i) => (
            <Reveal key={edu.level} as="article" className="card edu-card" delay={(i % 2) * 90}>
              <div className="edu-card__top">
                <span className="badge">{edu.level}</span>
                <span className="edu-card__duration">
                  <i className="far fa-calendar"></i> {edu.duration}
                </span>
              </div>
              <h3 className="edu-card__degree">{edu.degree}</h3>
              <p className="edu-card__school">
                {edu.institution}
                <span>
                  <i className="fas fa-location-dot"></i> {edu.place}
                </span>
              </p>
              <p className="edu-card__score">
                <i className="fas fa-award"></i> {edu.score}
              </p>
              <ul className="edu-card__details">
                {edu.details.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
