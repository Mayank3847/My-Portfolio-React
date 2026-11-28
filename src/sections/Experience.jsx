import React from "react";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import { experience } from "../data/profile";

export default function Experience() {
  return (
    <section id="experience" className="section section--alt">
      <div className="container">
        <SectionHeading
          index="02"
          eyebrow="Experience"
          title="Where I'm working"
          subtitle="Building reliable infrastructure for evaluating AI coding models."
        />

        <div className="timeline">
          {experience.map((job) => (
            <Reveal key={job.company} className="timeline__item">
              <span className="timeline__dot" aria-hidden="true"></span>
              <article className="card exp-card">
                <header className="exp-card__header">
                  <div className="exp-card__logo" aria-hidden="true">
                    {job.company.charAt(0)}
                  </div>
                  <div className="exp-card__heading">
                    <h3>{job.role}</h3>
                    <p className="exp-card__company">
                      {job.company} <span>· {job.legalName}</span>
                    </p>
                  </div>
                  <div className="exp-card__meta">
                    <span className={`badge ${job.current ? "badge--live" : ""}`}>
                      {job.current && <span className="status-pill__dot"></span>}
                      {job.duration}
                    </span>
                    <span className="exp-card__location">
                      <i className="fas fa-location-dot"></i> {job.location}
                    </span>
                  </div>
                </header>

                <p className="exp-card__summary">{job.summary}</p>

                <div className="exp-groups">
                  {job.highlights.map((group) => (
                    <div key={group.title} className="exp-group">
                      <h4 className="exp-group__title">
                        <span className="exp-group__icon">
                          <i className={group.icon}></i>
                        </span>
                        {group.title}
                      </h4>
                      <ul className="check-list">
                        {group.points.map((point) => (
                          <li key={point}>
                            <i className="fas fa-circle-check"></i>
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>

                <div className="tag-list">
                  {job.tech.map((t) => (
                    <span key={t} className="tag">
                      {t}
                    </span>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
