import React, { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import { profile, socials } from "../data/profile";

// EmailJS credentials (from the EmailJS dashboard) — messages arrive in Mayank's inbox.
const EMAILJS_SERVICE_ID = "service_xew0rzo";
const EMAILJS_TEMPLATE_ID = "template_wtbfb8f";
const EMAILJS_PUBLIC_KEY = "asIcOcyKKcACd5-yh";

const linkedin = socials.find((s) => s.label === "LinkedIn");

const contactItems = [
  { icon: "fas fa-envelope", label: "Email", value: profile.email, href: `mailto:${profile.email}` },
  { icon: "fas fa-phone", label: "Phone", value: profile.phone, href: profile.phoneHref },
  { icon: "fab fa-linkedin-in", label: "LinkedIn", value: "mayank-shekhar", href: linkedin.href, external: true },
  { icon: "fas fa-location-dot", label: "Location", value: profile.location },
];

export default function Contact() {
  const form = useRef();
  const [status, setStatus] = useState("idle"); // idle | sending | success | error

  const sendEmail = (e) => {
    e.preventDefault();
    setStatus("sending");
    emailjs
      .sendForm(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, form.current, EMAILJS_PUBLIC_KEY)
      .then(
        () => {
          setStatus("success");
          form.current.reset();
        },
        (error) => {
          console.error("EmailJS error:", error?.text || error);
          setStatus("error");
        }
      );
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <SectionHeading
          index="07"
          eyebrow="Contact"
          title="Let's build something great together"
          subtitle="Have a role, a project or a question? My inbox is always open — I'll get back to you as soon as I can."
        />

        <div className="contact">
          <Reveal className="contact__info">
            {contactItems.map((item) => {
              const content = (
                <>
                  <span className="fact__icon">
                    <i className={item.icon}></i>
                  </span>
                  <div>
                    <span className="fact__label">{item.label}</span>
                    <span className="fact__value">{item.value}</span>
                  </div>
                </>
              );
              return item.href ? (
                <a
                  key={item.label}
                  href={item.href}
                  className="fact card card--link"
                  target={item.external ? "_blank" : undefined}
                  rel={item.external ? "noreferrer" : undefined}
                >
                  {content}
                </a>
              ) : (
                <div key={item.label} className="fact card">
                  {content}
                </div>
              );
            })}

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
          </Reveal>

          <Reveal className="card contact__form-wrap" delay={120}>
            <form ref={form} onSubmit={sendEmail} className="contact__form">
              <div className="field">
                <label htmlFor="contact-name">Your name</label>
                <input id="contact-name" type="text" name="name" placeholder="John Doe" autoComplete="name" required />
              </div>
              <div className="field">
                <label htmlFor="contact-email">Your email</label>
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  placeholder="john.doe@example.com"
                  autoComplete="email"
                  required
                />
              </div>
              <div className="field">
                <label htmlFor="contact-message">Message</label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows="5"
                  placeholder="Hi Mayank, I'd like to talk about…"
                  required
                ></textarea>
              </div>

              <button type="submit" className="btn btn--primary btn--block" disabled={status === "sending"}>
                {status === "sending" ? (
                  <>
                    <i className="fas fa-spinner fa-spin"></i> Sending…
                  </>
                ) : (
                  <>
                    <i className="fas fa-paper-plane"></i> Send message
                  </>
                )}
              </button>

              <div className="form-status" role="status" aria-live="polite">
                {status === "success" && (
                  <p className="form-status__msg form-status__msg--ok">
                    <i className="fas fa-circle-check"></i> Thanks! Your message has been sent — I'll reply soon.
                  </p>
                )}
                {status === "error" && (
                  <p className="form-status__msg form-status__msg--err">
                    <i className="fas fa-circle-exclamation"></i> Something went wrong. Please try again or email me at{" "}
                    <a href={`mailto:${profile.email}`}>{profile.email}</a>.
                  </p>
                )}
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
