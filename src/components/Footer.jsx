import React, { useEffect, useState } from "react";
import { navLinks, profile, socials } from "../data/profile";

export default function Footer() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 600);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <a href="#home" className="navbar__logo">
            <span className="navbar__mark">MS</span>
            <span className="navbar__name">{profile.name}</span>
          </a>
          <p>{profile.headline}</p>
        </div>

        <ul className="footer__links">
          {navLinks.map((l) => (
            <li key={l.id}>
              <a href={`#${l.id}`}>{l.label}</a>
            </li>
          ))}
        </ul>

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

      <div className="container footer__bottom">
        <p>© {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
        <p>Built with React &amp; Vite</p>
      </div>

      <a href="#home" className={`to-top ${showTop ? "is-visible" : ""}`} aria-label="Back to top">
        <i className="fas fa-arrow-up"></i>
      </a>
    </footer>
  );
}
