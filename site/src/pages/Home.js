import React from 'react';
import { Link } from 'react-router-dom';
import { FiArrowRight, FiArrowUpRight, FiDatabase, FiCode, FiCpu, FiShield, FiDownload, FiMapPin } from 'react-icons/fi';
import Layout, { Reveal, cvFiles, socials } from '../components/Layout';
import { ExperienceItem, ProjectCard, SectionHeader } from '../components/Blocks';
import { usePrefs } from '../context/Preferences';
import { profile } from '../i18n/content';
import profilePhoto from '../assets/img/profile.jpg';
import beeiaPhoto from '../assets/img/beeia-reboot.jpg';

const whatIcons = [<FiDatabase />, <FiCode />, <FiCpu />, <FiShield />];

function Home() {
  const { t, lang } = usePrefs();
  const h = t.home;
  const cv = cvFiles[lang];
  const featured = t.projects.items.filter((p) => p.featured && p.id !== 'beeia');

  return (
    <Layout>
      {/* ── HERO ── */}
      <section className="pf-hero">
        <div className="pf-container pf-hero-grid">
          <div className="pf-hero-text">
            <span className="pf-badge">
              <span className="pf-pulse" />
              {h.badge}
            </span>
            <h1>
              {h.title[0]} <span className="pf-hl">{h.title[1]}</span>
              <br />
              <span className="pf-muted-h">{h.title[2]}</span>
            </h1>
            <p className="pf-lead">{h.sub}</p>

            <div className="pf-actions">
              <Link to="/projects" className="pf-btn pf-btn-primary">
                {h.ctaProjects} <FiArrowRight />
              </Link>
              <a href={cv.href} download={cv.name} className="pf-btn pf-btn-ghost">
                <FiDownload /> {t.common.cv}
              </a>
            </div>

            <div className="pf-socials pf-hero-socials">
              {socials.map((s) => (
                <a key={s.key} href={s.href} target="_blank" rel="noreferrer" aria-label={s.label}>
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          <Reveal className="pf-hero-card">
            <div className="pf-photo">
              <img src={profilePhoto} alt={profile.name} />
            </div>
            <div className="pf-hero-card-body">
              <h3>{profile.name}</h3>
              <p>{h.roleCard}</p>
              <dl>
                <div>
                  <dt>
                    <FiMapPin />
                  </dt>
                  <dd>{h.location}</dd>
                </div>
                <div>
                  <dt>{h.focus}</dt>
                  <dd>{h.focusValue}</dd>
                </div>
                <div>
                  <dt>{h.education}</dt>
                  <dd>{h.educationValue}</dd>
                </div>
              </dl>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── STATS ── */}
      <section className="pf-container pf-stats" aria-label="Números">
        {h.stats.map((s, i) => (
          <Reveal className="pf-stat" key={s.label} delay={i * 70}>
            <strong>{s.val}</strong>
            <span>{s.label}</span>
          </Reveal>
        ))}
      </section>

      {/* ── BEEIA / REBOOT ── */}
      <section className="pf-section">
        <div className="pf-container">
          <Reveal className="pf-spotlight">
            <figure className="pf-spotlight-photo">
              <img src={beeiaPhoto} alt={h.beeia.caption} loading="lazy" />
              <figcaption>{h.beeia.caption}</figcaption>
            </figure>
            <div className="pf-spotlight-body">
              <span className="pf-tag">{h.beeia.tag}</span>
              <h2>{h.beeia.title}</h2>
              <p>{h.beeia.text}</p>
              <blockquote>{h.beeia.quote}</blockquote>
              <div className="pf-spotlight-numbers">
                {h.beeia.numbers.map((n) => (
                  <div key={n.label}>
                    <strong>{n.val}</strong>
                    <span>{n.label}</span>
                  </div>
                ))}
              </div>
              <a
                href="https://github.com/Mayronmalaquias/tpotce-TCC"
                target="_blank"
                rel="noreferrer"
                className="pf-link-arrow"
              >
                {h.beeia.cta} <FiArrowUpRight />
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── O QUE FAÇO ── */}
      <section className="pf-section">
        <div className="pf-container">
          <SectionHeader tag={h.whatTag} title={h.whatTitle} />
          <div className="pf-grid-4">
            {h.what.map((w, i) => (
              <Reveal className="pf-card pf-what" key={w.title} delay={i * 70}>
                <div className="pf-what-icon">{whatIcons[i]}</div>
                <h3>{w.title}</h3>
                <p>{w.desc}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── EXPERIÊNCIA ── */}
      <section className="pf-section">
        <div className="pf-container pf-split">
          <div>
            <SectionHeader tag={h.expTag} title={h.expTitle} />
            <Link to="/about" className="pf-link-arrow">
              {t.nav.about} <FiArrowRight />
            </Link>
          </div>
          <div className="pf-exp-list">
            {t.experience.map((e) => (
              <Reveal key={e.role + e.period}>
                <ExperienceItem item={{ ...e, bullets: e.bullets.slice(0, 3) }} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── PROJETOS EM DESTAQUE ── */}
      <section className="pf-section">
        <div className="pf-container">
          <div className="pf-row-between">
            <SectionHeader tag={h.featuredTag} title={h.featuredTitle} />
            <Link to="/projects" className="pf-link-arrow">
              {t.common.allProjects} <FiArrowRight />
            </Link>
          </div>
          <div className="pf-grid-2">
            {featured.map((p, i) => (
              <Reveal key={p.id} delay={i * 80}>
                <ProjectCard project={p} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="pf-section">
        <div className="pf-container">
          <Reveal className="pf-cta">
            <div>
              <h2>{h.ctaTitle}</h2>
              <p>{h.ctaText}</p>
            </div>
            <div className="pf-actions">
              <Link to="/contact" className="pf-btn pf-btn-primary">
                {t.common.contactMe} <FiArrowRight />
              </Link>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" className="pf-btn pf-btn-ghost">
                LinkedIn <FiArrowUpRight />
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </Layout>
  );
}

export default Home;
