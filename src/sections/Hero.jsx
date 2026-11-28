import React from "react";
import { ReactTyped } from "react-typed";
import { profile, socials, stats } from "../data/profile";
import CountUp from "../components/CountUp";

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero__bg" aria-hidden="true">
        <div className="hero__glow hero__glow--one"></div>
        <div className="hero__glow hero__glow--two"></div>
        <div className="hero__grid"></div>
      </div>

      <div className="container hero__inner">
        <div className="hero__content">
          <a href="#experience" className="status-pill">
            <span className="status-pill__dot"></span>
            Currently {profile.role} at <strong>{profile.company}</strong>
          </a>

          <h1 className="hero__title">
            Hi, I'm <span className="gradient-text">{profile.name}</span>
          </h1>

          <p className="hero__role">
            <ReactTyped strings={profile.roles} typeSpeed={45} backSpeed={25} backDelay={1800} loop />
          </p>

          <p className="hero__intro">{profile.intro}</p>

          <div className="hero__ctas">
            <a href="#projects" className="btn btn--primary">
              <i className="fas fa-layer-group"></i> View Projects
            </a>
            <a href={profile.resume} download="Mayank_Shekhar_Resume.pdf" className="btn btn--outline">
              <i className="fas fa-download"></i> Download Resume
            </a>
            <a href="#contact" className="btn btn--ghost">
              <i className="fas fa-paper-plane"></i> Get in Touch
            </a>
          </div>

          <div className="social-row">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target={s.href.startsWith("mailto:") ? undefined : "_blank"}
                rel="noreferrer"
                className="social-btn"
                aria-label={s.label}
                title={s.label}
              >
                <i className={s.icon}></i>
              </a>
            ))}
          </div>
        </div>

        <div className="hero__visual">
          <div className="hero__photo-ring">
            <img src={profile.photo} alt={`${profile.name}, ${profile.role}`} className="hero__photo" />
          </div>
          <span className="float-chip float-chip--one">
            <i className="fab fa-docker"></i> Docker
          </span>
          <span className="float-chip float-chip--two">
            <i className="fab fa-react"></i> MERN
          </span>
          <span className="float-chip float-chip--three">
            <i className="fab fa-aws"></i> AWS
          </span>
        </div>
      </div>

      <div className="container">
        <ul className="hero__stats">
          {stats.map((s) => (
            <li key={s.label}>
              <strong>{s.count ? <CountUp to={s.value} suffix={s.suffix} /> : `${s.value}${s.suffix}`}</strong>
              <span>{s.label}</span>
            </li>
          ))}
        </ul>
      </div>

      <a href="#about" className="hero__scroll" aria-label="Scroll to About section">
        <span></span>
      </a>
    </section>
  );
}
