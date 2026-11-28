import React, { useMemo, useState } from "react";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import { projects } from "../data/projects";

const filters = [
  { id: "all", label: "All" },
  { id: "fullstack", label: "Full Stack" },
  { id: "frontend", label: "Frontend" },
  { id: "mini", label: "Mini Projects" },
];

const categoryLabel = { fullstack: "Full Stack", frontend: "Frontend", mini: "Mini Project" };
const PAGE_SIZE = 6;
const MAX_TAGS = 5;

function ProjectCard({ project, index }) {
  const [open, setOpen] = useState(false);
  const extraTags = project.tech.length - MAX_TAGS;

  return (
    <Reveal as="article" className="card project-card" delay={(index % 3) * 90}>
      <a
        href={project.live}
        target="_blank"
        rel="noreferrer"
        className="project-card__media"
        aria-label={`Open live demo of ${project.title}`}
      >
        <img src={project.image} alt={`${project.title} preview`} loading="lazy" />
        <span className="project-card__overlay" aria-hidden="true">
          <span>
            <i className="fas fa-arrow-up-right-from-square"></i> View live
          </span>
        </span>
        <span className="badge project-card__badge">{categoryLabel[project.category]}</span>
        {project.featured && (
          <span className="badge badge--featured project-card__featured">
            <i className="fas fa-star"></i> Featured
          </span>
        )}
      </a>

      <div className="project-card__body">
        <h3 className="project-card__title">{project.title}</h3>
        <p className="project-card__desc">{project.short}</p>

        <div className="tag-list tag-list--sm">
          {project.tech.slice(0, MAX_TAGS).map((t) => (
            <span key={t} className="tag">
              {t}
            </span>
          ))}
          {extraTags > 0 && <span className="tag tag--more">+{extraTags}</span>}
        </div>

        {open && (
          <ul className="project-card__details">
            {project.details.map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ul>
        )}

        <div className="project-card__actions">
          <a href={project.live} target="_blank" rel="noreferrer" className="btn btn--primary btn--sm">
            <i className="fas fa-arrow-up-right-from-square"></i> Live Demo
          </a>
          <a href={project.github} target="_blank" rel="noreferrer" className="btn btn--outline btn--sm">
            <i className="fab fa-github"></i> Code
          </a>
          <button
            type="button"
            className="link-btn"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
          >
            {open ? "Hide details" : "Key features"}
            <i className={`fas fa-chevron-${open ? "up" : "down"}`}></i>
          </button>
        </div>
      </div>
    </Reveal>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState("all");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const filtered = useMemo(
    () => (filter === "all" ? projects : projects.filter((p) => p.category === filter)),
    [filter]
  );
  const shown = filtered.slice(0, visibleCount);

  const counts = useMemo(() => {
    const c = { all: projects.length };
    projects.forEach((p) => {
      c[p.category] = (c[p.category] || 0) + 1;
    });
    return c;
  }, []);

  const selectFilter = (id) => {
    setFilter(id);
    setVisibleCount(PAGE_SIZE);
  };

  return (
    <section id="projects" className="section section--alt">
      <div className="container">
        <SectionHeading
          index="04"
          eyebrow="Projects"
          title="Things I've built"
          subtitle="Full-stack, real-time and frontend applications — each with a live demo and source code."
        />

        <div className="filters" role="tablist" aria-label="Filter projects">
          {filters.map((f) => (
            <button
              key={f.id}
              type="button"
              role="tab"
              aria-selected={filter === f.id}
              className={`filter-btn ${filter === f.id ? "is-active" : ""}`}
              onClick={() => selectFilter(f.id)}
            >
              {f.label}
              <span className="filter-btn__count">{counts[f.id] || 0}</span>
            </button>
          ))}
        </div>

        <div className="projects-grid" key={filter}>
          {shown.map((p, i) => (
            <ProjectCard key={p.title} project={p} index={i} />
          ))}
        </div>

        <div className="projects-more">
          {visibleCount < filtered.length ? (
            <button type="button" className="btn btn--outline" onClick={() => setVisibleCount((n) => n + PAGE_SIZE)}>
              Show more projects <i className="fas fa-chevron-down"></i>
            </button>
          ) : (
            filtered.length > PAGE_SIZE && (
              <button
                type="button"
                className="btn btn--ghost"
                onClick={() => {
                  setVisibleCount(PAGE_SIZE);
                  document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                Show less <i className="fas fa-chevron-up"></i>
              </button>
            )
          )}
          <a href="https://github.com/Mayank3847" target="_blank" rel="noreferrer" className="btn btn--ghost">
            <i className="fab fa-github"></i> More on GitHub
          </a>
        </div>
      </div>
    </section>
  );
}
