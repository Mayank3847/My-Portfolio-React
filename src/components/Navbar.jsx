import React, { useEffect, useRef, useState } from "react";
import { navLinks, profile } from "../data/profile";
import useActiveSection from "../hooks/useActiveSection";

const sectionIds = ["home", ...navLinks.map((l) => l.id)];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const active = useActiveSection(sectionIds);
  const progressRef = useRef(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(1, window.scrollY / max) : 0;
      if (progressRef.current) progressRef.current.style.transform = `scaleX(${progress})`;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock page scroll while the mobile menu is open; close it on Escape.
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    const onKey = (e) => e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  const close = () => setMenuOpen(false);

  return (
    <header className={`navbar ${scrolled ? "navbar--scrolled" : ""}`}>
      <nav className="navbar__inner container" aria-label="Main navigation">
        <a href="#home" className="navbar__logo" onClick={close} aria-label="Mayank Shekhar — home">
          <span className="navbar__mark">MS</span>
          <span className="navbar__name">{profile.name}</span>
        </a>

        <ul className={`navbar__links ${menuOpen ? "is-open" : ""}`}>
          {navLinks.map((link) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                className={active === link.id ? "is-active" : ""}
                onClick={close}
              >
                {link.label}
              </a>
            </li>
          ))}
          <li className="navbar__resume-mobile">
            <a href={profile.resume} target="_blank" rel="noreferrer" className="btn btn--primary" onClick={close}>
              <i className="fas fa-file-arrow-down"></i> Resume
            </a>
          </li>
        </ul>

        <div className="navbar__actions">
          <a href={profile.resume} target="_blank" rel="noreferrer" className="btn btn--outline btn--sm navbar__resume">
            <i className="fas fa-file-lines"></i> Resume
          </a>
          <button
            type="button"
            className={`navbar__toggle ${menuOpen ? "is-open" : ""}`}
            onClick={() => setMenuOpen((o) => !o)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </nav>
      <div className="scroll-progress" ref={progressRef} aria-hidden="true"></div>
      {menuOpen && <div className="navbar__backdrop" onClick={close} aria-hidden="true"></div>}
    </header>
  );
}
