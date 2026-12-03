import { useEffect, useMemo, useState } from "react";
import { CONTACT, copy, waLink } from "./data.js";
import profile from "./assets/profile.png";

const WaIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12.04 2a9.9 9.9 0 0 0-8.43 15.1L2 22l5.05-1.55A9.9 9.9 0 1 0 12.04 2Zm0 18.1a8.2 8.2 0 0 1-4.18-1.14l-.3-.18-3 .92.97-2.93-.2-.31a8.2 8.2 0 1 1 6.7 3.64Zm4.5-6.14c-.25-.12-1.46-.72-1.69-.8-.22-.08-.39-.12-.55.12-.17.25-.64.8-.78.96-.14.17-.29.19-.53.06a6.7 6.7 0 0 1-3.32-2.9c-.25-.43.25-.4.72-1.34.08-.16.04-.3-.02-.42-.06-.12-.55-1.33-.76-1.82-.2-.48-.4-.41-.55-.42h-.47c-.16 0-.43.06-.65.3-.22.25-.86.84-.86 2.05s.88 2.38 1 2.55c.12.16 1.73 2.64 4.2 3.7 1.56.67 2.17.73 2.95.62.48-.07 1.46-.6 1.67-1.17.2-.58.2-1.07.14-1.17-.06-.1-.22-.16-.47-.28Z" />
  </svg>
);
const PhoneIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.2a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z" />
  </svg>
);

/* ── Header ─────────────────────────────────────────────── */
function Header({ c }) {
  return (
    <header className="header">
      <a className="brand" href="#top" aria-label={c.brand}>
        <img src={profile} alt="" width="44" height="44" />
        <span>Sha Life Coaching<small>& Counselling Centre</small></span>
      </a>
      <nav className="nav" aria-label="Main">
        <a href="#students">{c.nav.help}</a>
        <a href="#about">{c.nav.about}</a>
        <a href="#thoughts">{c.nav.thoughts}</a>
        <a href="#community">{c.nav.community}</a>
        <a href="#contact">{c.nav.contact}</a>
      </nav>
      <a className="header-services" href="#students">Services</a>
    </header>
  );
}

/* ── Hero with breathing photo ──────────────────────────── */
function Hero({ c }) {
  return (
    <section className="hero" id="top">
      <div className="hero-text">
        <p className="tagline">{c.hero.tagline}</p>
        <h1>{c.hero.title}</h1>
        <p className="lead">{c.hero.sub}</p>
        <div className="actions">
          <a className="btn btn-ghost" href="#students">
            Explore services
          </a>
          <a className="btn btn-wa" href={waLink(c.hero.wa)} target="_blank" rel="noreferrer">
            <WaIcon /> {c.hero.wa}
          </a>
          <a className="btn btn-ghost" href={`tel:${CONTACT.phoneTel}`}>
            <PhoneIcon /> {c.hero.call} · {CONTACT.phoneDisplay}
          </a>
        </div>
      </div>

      <div className="hero-visual">
        <div className="orb">
          <span className="ring r3" />
          <span className="ring r2" />
          <span className="ring r1" />
          <img className="portrait" src={profile} alt="J.P. Shalina, founder of Sha Life Coaching & Counselling Centre" />
        </div>
      </div>
    </section>
  );
}

function Wave({ top, bottom }) {
  return (
    <svg className="wave" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true" style={{ background: bottom }}>
      <path d="M0 70 C240 10 480 120 760 70 S1220 10 1440 60 V0 H0 Z" fill={top} />
      <path d="M0 78 C260 30 500 124 780 82 S1230 30 1440 72" fill="none" stroke="url(#wg)" strokeWidth="5" strokeLinecap="round" />
      <defs>
        <linearGradient id="wg" x1="0" x2="1">
          <stop offset="0" stopColor="#1FC4BD" />
          <stop offset=".55" stopColor="#6C3DB0" />
          <stop offset="1" stopColor="#1FC4BD" />
        </linearGradient>
      </defs>
    </svg>
  );
}

/* ── Student support picker ─────────────────────────────── */
function Students({ c }) {
  const [active, setActive] = useState(0);
  const item = c.students.items[active];
  return (
    <section className="section students" id="students">
      <div className="wrap">
        <h2>{c.students.title}</h2>
        <p className="sub">{c.students.lead}</p>
        <div className="picker">
          <div className="picker-list" role="tablist" aria-orientation="vertical">
            {c.students.items.map((it, i) => (
              <button key={it.k} role="tab" aria-selected={i === active} className={i === active ? "on" : ""} onClick={() => setActive(i)}>
                {it.t}
              </button>
            ))}
          </div>
          <div className="picker-panel" role="tabpanel" key={item.k}>
            <p className="feel">“{item.feel}”</p>
            <h3>{c.students.help}</h3>
            <p>{item.help}</p>
            <a className="btn btn-wa" href={waLink(c.students.msg(item.t))} target="_blank" rel="noreferrer">
              <WaIcon /> {c.students.cta}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── About ──────────────────────────────────────────────── */
function About({ c }) {
  return (
    <section className="section about" id="about">
      <div className="wrap about-grid">
        <div className="about-copy">
          <h2>{c.about.title}</h2>
          <p>{c.about.p1}</p>
          <p>{c.about.p2}</p>
          <div className="founder">
            <img src={profile} alt="" width="56" height="56" />
            <div>
              <strong>{CONTACT.name}</strong>
              <span>{c.about.founder}</span>
            </div>
          </div>
        </div>
        <ul className="pillars">
          {c.about.list.map((x) => (
            <li key={x.t}>
              <h3>{x.t}</h3>
              <p>{x.d}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ── Process (a real sequence → numbered) ───────────────── */
function Process({ c }) {
  return (
    <section className="section process">
      <div className="wrap">
        <h2>{c.process.title}</h2>
        <ol className="steps">
          {c.process.steps.map((s, i) => (
            <li key={s.t}>
              <span className="num">{i + 1}</span>
              <h3>{s.t}</h3>
              <p>{s.d}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ── Daily thought ──────────────────────────────────────── */
function Thoughts({ c }) {
  const day = useMemo(() => Math.floor(Date.now() / 86400000), []);
  const [i, setI] = useState(day % c.thoughts.items.length);
  const list = c.thoughts.items;
  return (
    <section className="section thoughts" id="thoughts">
      <div className="wrap">
        <h2>{c.thoughts.title}</h2>
        <blockquote key={i + c.thoughts.next}>{list[i % list.length]}</blockquote>
        <button className="btn btn-light" onClick={() => setI((i + 1) % list.length)}>{c.thoughts.next}</button>
      </div>
    </section>
  );
}

/* ── Community ──────────────────────────────────────────── */
function Community({ c }) {
  return (
    <section className="section community" id="community">
      <div className="wrap community-card">
        <div>
          <h2>{c.community.title}</h2>
          <p className="sub">{c.community.sub}</p>
          <ul className="tags">
            {c.community.tags.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>
        <a className="btn btn-wa big" href={CONTACT.channel} target="_blank" rel="noreferrer">
          <WaIcon size={24} /> {c.community.cta}
        </a>
      </div>
    </section>
  );
}

/* ── Contact ────────────────────────────────────────────── */
function Contact({ c }) {
  return (
    <section className="section contact" id="contact">
      <div className="wrap">
        <h2>{c.contact.title}</h2>
        <p className="sub">{c.contact.sub}</p>
        <div className="actions center">
          <a className="btn btn-wa" href={waLink(c.hero.wa)} target="_blank" rel="noreferrer">
            <WaIcon /> {c.contact.wa}
          </a>
          <a className="btn btn-light" href={`tel:${CONTACT.phoneTel}`}>
            <PhoneIcon /> {c.contact.call} {CONTACT.phoneDisplay}
          </a>
        </div>
        <p className="safety">{c.contact.note}</p>
      </div>
    </section>
  );
}

export default function App() {
  const c = copy.en;

  useEffect(() => {
    document.documentElement.lang = "en";
  }, []);

  return (
    <>
      <Header c={c} />
      <main>
        <Hero c={c} />
        <Wave top="#F5F2FA" bottom="#ffffff" />
        <Students c={c} />
        <About c={c} />
        <Process c={c} />
        <Thoughts c={c} />
        <Community c={c} />
        <Contact c={c} />
      </main>
      <footer className="footer">
        <img src={profile} alt="" width="36" height="36" />
        <span>{c.brand}</span>
        <span className="muted">{c.footer}</span>
      </footer>
      <a className="float-wa" href={waLink(c.hero.wa)} target="_blank" rel="noreferrer" aria-label={c.float}>
        <WaIcon size={28} />
      </a>
    </>
  );
}
