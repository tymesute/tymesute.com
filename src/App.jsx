import { useState } from "react";
import { useTypewriter, Cursor } from "react-simple-typewriter";
import { about, experience, projects, contact, spotifyTrack } from "./data";
import "./index.css";

import portrait from "/src/assets/portrait.jpg";
import nyc from "/src/assets/nyc.jpg";
import sf from "/src/assets/sf.jpg";
import img1788 from "/src/assets/img_1788.jpg";
import melrose from "/src/assets/melrose.jpg";
import mocha1 from "/src/assets/mocha1.jpg";
import img7072 from "/src/assets/img_7072.jpg";
import img4923 from "/src/assets/img_4923.jpg";
import friends1 from "/src/assets/friends1.jpg";

import agoda from "/src/assets/logos/agoda.png";
import sixnetwork from "/src/assets/logos/sixnetwork.png";
import chula from "/src/assets/logos/chula.png";
import withu from "/src/assets/logos/withu.png";
import covid19th from "/src/assets/logos/covid19th.png";
import notability from "/src/assets/logos/notability.png";
import wellington from "/src/assets/logos/wellington.png";

// Each row and each column has one darker photo and one photo with people,
// and the three rows average about the same brightness.
const photos = [portrait, sf, mocha1, img4923, nyc, melrose, img1788, friends1, img7072];
const logos = { notability, wellington, agoda, sixnetwork, chula, withu, covid19th };
// Logos that are full-bleed app icons rather than marks on a white tile.
const fullBleed = new Set(["withu", "covid19th", "notability", "wellington"]);

function ExternalLink({ href, children }) {
  return (
    <a href={href} target="_blank" rel="noreferrer">
      {children}
    </a>
  );
}

function Logo({ logo, monogram }) {
  if (logo) {
    return (
      <span className={`logo${fullBleed.has(logo) ? " logo-bleed" : ""}`}>
        <img src={logos[logo]} alt="" />
      </span>
    );
  }
  return <span className="logo logo-monogram">{monogram}</span>;
}

function Entry({ title, subtitle, meta, bullets, links, open, logo, monogram }) {
  return (
    <details className="entry" open={open}>
      <summary>
        <Logo logo={logo} monogram={monogram} />
        <div className="entry-text">
          <div className="entry-head">
            <span className="entry-title">{title}</span>
            <span className="entry-meta">{meta}</span>
          </div>
          {subtitle && <div className="entry-sub">{subtitle}</div>}
        </div>
      </summary>
      <div className="entry-body">
        <ul>
          {bullets.map((b) => (
            <li key={b}>{b}</li>
          ))}
        </ul>
        {links && (
          <div className="entry-links">
            {links.map((l) => (
              <ExternalLink key={l.href} href={l.href}>
                {l.label} ↗
              </ExternalLink>
            ))}
          </div>
        )}
      </div>
    </details>
  );
}

function ThemeToggle() {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme);
  const next = theme === "dark" ? "light" : "dark";

  function toggle() {
    document.documentElement.dataset.theme = next;
    localStorage.setItem("theme", next);
    setTheme(next);
  }

  return (
    <button className="theme-toggle" onClick={toggle} aria-label={`Switch to ${next} mode`} title={`Switch to ${next} mode`}>
      {theme === "dark" ? (
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
        </svg>
      ) : (
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
        </svg>
      )}
    </button>
  );
}

export default function App() {
  const [greeting] = useTypewriter({
    words: ["Hello,", "สวัสดีครับ,"],
    loop: 0,
    typeSpeed: 110,
    deleteSpeed: 70,
    delaySpeed: 1800,
  });

  return (
    <main>
      <header className="top">
        <a href="#" className="wordmark">
          {about.name}
        </a>
        <nav>
          <a href="#experience">Experience</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
          <ThemeToggle />
        </nav>
      </header>

      <section className="hero">
        <h1>
          {greeting}
          <Cursor cursorStyle="|" /> I&apos;m Tyme 👋
        </h1>
        {about.intro.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </section>

      <div className="gallery">
        {photos.map((src, i) => (
          <img key={src} src={src} alt="" loading={i < 3 ? "eager" : "lazy"} />
        ))}
      </div>

      <section id="experience">
        <h2>Experience</h2>
        {experience.map((e, i) => (
          <Entry
            key={e.company}
            title={e.company}
            subtitle={[e.role, e.location].join(" · ")}
            meta={e.dates}
            bullets={e.bullets}
            links={e.link && [e.link]}
            logo={e.logo}
            monogram={e.monogram}
            open={i === 0}
          />
        ))}
      </section>

      <section id="projects">
        <h2>Projects</h2>
        {projects.map((p, i) => (
          <Entry
            key={p.name}
            title={p.name}
            subtitle={p.stack}
            meta={p.dates}
            bullets={p.bullets}
            links={p.links}
            logo={p.logo}
            open={i === 0}
          />
        ))}
      </section>

      <section>
        <h2>Outside of work</h2>
        <p>What I&apos;m listening to 🎵</p>
        <iframe
          className="embed-spotify"
          src={`https://open.spotify.com/embed/track/${spotifyTrack}?utm_source=generator&theme=0`}
          allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
          loading="lazy"
          title="Spotify track"
        />
      </section>

      <section id="contact">
        <h2>Contact</h2>
        <p>Let&apos;s get in touch.</p>
        <div className="contact-links">
          {contact.map((c) => (
            <ExternalLink key={c.href} href={c.href}>
              {c.label} ↗
            </ExternalLink>
          ))}
        </div>
      </section>

      <footer>
        <span>© {new Date().getFullYear()} Tyme Suteesopon</span>
        <ExternalLink href="https://github.com/tymesute/tymesute.com">View source</ExternalLink>
      </footer>
    </main>
  );
}
