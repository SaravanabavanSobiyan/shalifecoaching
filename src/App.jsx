import { useEffect } from "react";
import { CONTACT, copy, waLink } from "./data.js";
import profile from "./assets/profile.png";

const WaIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12.04 2a9.9 9.9 0 0 0-8.43 15.1L2 22l5.05-1.55A9.9 9.9 0 1 0 12.04 2Zm0 18.1a8.2 8.2 0 0 1-4.18-1.14l-.3-.18-3 .92.97-2.93-.2-.31a8.2 8.2 0 1 1 6.7 3.64Zm4.5-6.14c-.25-.12-1.46-.72-1.69-.8-.22-.08-.39-.12-.55.12-.17.25-.64.8-.78.96-.14.17-.29.19-.53.06a6.7 6.7 0 0 1-3.32-2.9c-.25-.43.25-.4.72-1.34.08-.16.04-.3-.02-.42-.06-.12-.55-1.33-.76-1.82-.2-.48-.4-.41-.55-.42h-.47c-.16 0-.43.06-.65.3-.22.25-.86.84-.86 2.05s.88 2.38 1 2.55c.12.16 1.73 2.64 4.2 3.7 1.56.67 2.17.73 2.95.62.48-.07 1.46-.6 1.67-1.17.2-.58.2-1.07.14-1.17-.06-.1-.22-.16-.47-.28Z" />
  </svg>
);

function Header({ c }) {
  return (
    <header className="header">
      <a className="brand" href="#top" aria-label={c.brand}>
        <img src={profile} alt="" width="44" height="44" />
        <span>{c.brand}<small>Psychology Professional</small></span>
      </a>
      <nav className="nav" aria-label="Main">
        <a href="#about">{c.nav.about}</a>
        <a href="#qualifications">{c.nav.qualifications}</a>
        <a href="#experience">{c.nav.experience}</a>
        <a href="#services">{c.nav.services}</a>
        <a href="#channel">{c.nav.channel}</a>
        <a href="#contact">{c.nav.contact}</a>
      </nav>
      <a className="header-services" href="#contact">Contact</a>
    </header>
  );
}

function Hero({ c }) {
  return (
    <section className="hero" id="top">
      <div className="hero-text">
        <p className="tagline">{c.hero.tagline}</p>
        <h1>{c.hero.title}</h1>
        <p className="lead">{c.hero.sub}</p>
      </div>
      <div className="hero-visual">
        <div className="orb">
          <span className="ring r3" /><span className="ring r2" /><span className="ring r1" />
          <img className="portrait" src={profile} alt="J.P. Shalina" />
        </div>
      </div>
    </section>
  );
}

function About({ c }) {
  return (
    <section className="section about" id="about">
      <div className="wrap about-grid">
        <div className="about-copy">
          <p className="eyebrow">Professional Profile</p>
          <h2>{c.about.title}</h2>
          <p>{c.about.p1}</p>
          <p>{c.about.p2}</p>
          <p>{c.about.p3}</p>
          <blockquote className="philosophy">“{c.philosophy}”</blockquote>
          <div className="founder">
            <img src={profile} alt="" width="56" height="56" />
            <div><strong>{CONTACT.name}</strong><span>{c.about.founder}</span></div>
          </div>
        </div>
        <ul className="pillars">
          {c.about.list.map((x) => <li key={x.t}><h3>{x.t}</h3><p>{x.d}</p></li>)}
        </ul>
      </div>
    </section>
  );
}

function Qualifications({ c }) {
  return (
    <section className="section" id="qualifications">
      <div className="wrap">
        <p className="eyebrow">Learning & Professional Development</p>
        <h2>Educational Qualifications</h2>
        <div className="two-column cards">
          <article className="card"><h3>Academic Qualifications</h3><ul>{c.qualifications.academic.map((v) => <li key={v}>{v}</li>)}</ul></article>
          <article className="card"><h3>Additional Education & Training</h3><ul>{c.qualifications.additional.map((v) => <li key={v}>{v}</li>)}</ul></article>
        </div>
        <h2 className="section-title">Professional Qualifications & Certifications</h2>
        <div className="tag-grid">{c.certifications.map((v) => <span key={v}>{v}</span>)}</div>
      </div>
    </section>
  );
}

function Experience({ c }) {
  const groups = [
    ["Academic & Teaching Experience", c.experience.academic],
    ["Training & Facilitation Experience", c.experience.training],
    ["Other Professional Experience", c.experience.other],
  ];
  return (
    <section className="section experience" id="experience">
      <div className="wrap">
        <p className="eyebrow">Career Journey</p>
        <h2>Professional Experience</h2>
        {groups.map(([title, items]) => (
          <div className="experience-group" key={title}>
            <h3>{title}</h3>
            <div className="timeline">
              {items.map(([role, place, detail]) => (
                <article key={role + place}><strong>{role}</strong><span>{place}</span><p>{detail}</p></article>
              ))}
            </div>
          </div>
        ))}
        <h3 className="section-title">Professional Affiliations</h3>
        <div className="affiliation-grid">
          {c.affiliations.map(([place, role]) => <article className="card" key={place}><strong>{place}</strong><span>{role}</span></article>)}
        </div>
      </div>
    </section>
  );
}

function Services({ c }) {
  return (
    <section className="section" id="services">
      <div className="wrap">
        <p className="eyebrow">What I Offer</p>
        <h2>My Professional Services</h2>
        <div className="service-grid">
          {c.services.map(([title, detail]) => <article className="service-card" key={title}><h3>{title}</h3><p>{detail}</p></article>)}
        </div>
        <h2 className="section-title">My Training & Workshop Areas</h2>
        <div className="tag-grid">{c.trainingAreas.map((v) => <span key={v}>{v}</span>)}</div>
      </div>
    </section>
  );
}

function ResearchAndVision({ c }) {
  return (
    <>
      <section className="section research">
        <div className="wrap research-grid">
          <article><p className="eyebrow">Academic Project</p><h2>Undergraduate Research</h2><blockquote>“{c.research}”</blockquote></article>
          <article><p className="eyebrow">Current Development</p><h2>MPhil in Psychology</h2><p>I am currently pursuing an MPhil in Psychology, with a continued interest in psychological research and academic development.</p></article>
        </div>
      </section>
      <section className="section vision">
        <div className="wrap vision-grid">
          <div><p className="eyebrow">My Vision</p><h2>Accessible Psychological Awareness</h2><p>To promote psychological awareness and make psychological knowledge accessible to individuals and communities while empowering people to achieve positive personal and social development.</p></div>
          <div><p className="eyebrow">My Mission</p><ul><li>To simplify psychology for everyday life.</li><li>To empower individuals through practical learning.</li><li>To promote mental health awareness.</li><li>To support positive child and adolescent development.</li><li>To encourage emotional intelligence and self-awareness.</li><li>To create meaningful learning experiences through training and facilitation.</li></ul></div>
        </div>
      </section>
    </>
  );
}

function Gallery({ c }) {
  const labels = ["Psychology Workshops", "Training Programmes", "Student Activities", "Guest Speaking Sessions", "Facilitation Experiences", "Academic Presentations", "Certificates & Achievements"];
  const galleryImages = [
    "/gallery/psychology-workshop.svg",
    "/gallery/training-programme.svg",
    "/gallery/student-activities.svg",
    "/gallery/guest-speaking.svg",
    "/gallery/facilitation.svg",
    "/gallery/academic-presentation.svg",
    "/gallery/certificates.svg",
  ];
  return (
    <section className="section gallery">
      <div className="wrap">
        <p className="eyebrow">Moments of Learning, Training & Growth</p>
        <h2>Professional Gallery</h2>
        <div className="gallery-grid">
          {labels.map((label, i) => (
            <figure className="gallery-placeholder" key={label}>
              <img src={galleryImages[i]} alt={`${label} illustration`} />
              <figcaption>{label}</figcaption>
            </figure>
          ))}
        </div>
        <h3 className="section-title">Achievements & Professional Activities</h3>
        <ul className="achievement-list">{c.achievements.map((v) => <li key={v}>{v}</li>)}</ul>
      </div>
    </section>
  );
}

function Channel() {
  return (
    <section className="section channel" id="channel">
      <div className="wrap channel-card">
        <div>
          <p className="eyebrow">Stay Connected</p>
          <h2>Join the WhatsApp Channel</h2>
          <p className="sub">Follow J.P. Shalina for psychology insights, training updates, workshops and professional programmes.</p>
        </div>
        <a className="btn btn-wa big" href={CONTACT.channelLink} target="_blank" rel="noopener noreferrer">
          <WaIcon size={24} /> Join Channel
        </a>
      </div>
    </section>
  );
}

function Contact({ c }) {
  return (
    <section className="section contact" id="contact">
      <div className="wrap">
        <p className="eyebrow">Professional Enquiries</p>
        <h2>{c.contact.title}</h2>
        <p className="sub">{c.contact.sub}</p>
        <div className="contact-details">
          <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
          <a href={`tel:${CONTACT.phoneTel}`}>{CONTACT.phoneDisplay}</a>
          <span>Sri Lanka</span>
        </div>
        <div className="social-links" aria-label="Social media">
          <a className="social-tiktok" href={CONTACT.tiktokLink} target="_blank" rel="noopener noreferrer">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19.6 7.1a7.1 7.1 0 0 1-4.3-1.5v8.1a6.1 6.1 0 1 1-5.3-6.1v3.4a2.8 2.8 0 1 0 2 2.7V2h3.3c.2 2.1 1.8 3.8 4.3 4v1.1Z" /></svg>
            <span>TikTok</span><span className="social-arrow" aria-hidden="true">↗</span>
          </a>
          <a className="social-facebook" href={CONTACT.facebookLink} target="_blank" rel="noopener noreferrer">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13.5 21v-8h2.7l.4-3.1h-3.1v-2c0-.9.3-1.5 1.6-1.5h1.7V3.6a22 22 0 0 0-2.5-.1c-2.5 0-4.2 1.5-4.2 4.3v2.1H7.3V13h2.8v8h3.4Z" /></svg>
            <span>Facebook</span><span className="social-arrow" aria-hidden="true">↗</span>
          </a>
        </div>
        <div className="actions center">
          <a className="btn btn-wa" href={waLink("Hello Shalina, I would like to discuss a professional programme.")} target="_blank" rel="noreferrer"><WaIcon /> {c.contact.wa}</a>
          <a className="btn btn-light" href={`tel:${CONTACT.phoneTel}`}>{c.contact.call} {CONTACT.phoneDisplay}</a>
          <a className="btn btn-channel" href={CONTACT.channelLink} target="_blank" rel="noopener noreferrer"><WaIcon /> Join WhatsApp Channel</a>
        </div>
        <p className="safety">{c.contact.note}</p>
      </div>
    </section>
  );
}

export default function App() {
  const c = copy.en;
  useEffect(() => { document.documentElement.lang = "en"; }, []);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return undefined;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -48px 0px" });

    const elements = document.querySelectorAll(".hero-text, .hero-visual, main > section:not(.hero) .wrap > *, .footer");
    elements.forEach((element) => {
      element.classList.add("reveal");
      observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);
  return (
    <>
      <Header c={c} />
      <main><Hero c={c} /><About c={c} /><Qualifications c={c} /><Experience c={c} /><Services c={c} /><ResearchAndVision c={c} /><Gallery c={c} /><Channel /><Contact c={c} /></main>
      <footer className="footer"><img src={profile} alt="" width="36" height="36" /><span>{c.brand}</span><span className="muted">{c.footer}</span></footer>
      <a className="float-wa" href={waLink("Hello Shalina")} target="_blank" rel="noreferrer" aria-label="WhatsApp"><WaIcon size={28} /></a>
    </>
  );
}
