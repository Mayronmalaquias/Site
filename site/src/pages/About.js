import React from 'react';
import { FiDownload } from 'react-icons/fi';
import Layout, { Reveal, cvFiles } from '../components/Layout';
import { ExperienceItem, SectionHeader } from '../components/Blocks';
import { usePrefs } from '../context/Preferences';
import { profile } from '../i18n/content';
import profilePhoto from '../assets/img/profile.jpg';

function About() {
  const { t, lang } = usePrefs();
  const a = t.about;
  const cv = cvFiles[lang];

  return (
    <Layout title={t.nav.about}>
      <section className="pf-page-hero">
        <div className="pf-container">
          <span className="pf-tag">{a.tag}</span>
          <h1>{a.title}</h1>
          <p className="pf-lead">{a.intro}</p>
        </div>
      </section>

      <section className="pf-section pf-section-tight">
        <div className="pf-container pf-about-grid">
          <Reveal className="pf-prose">
            {a.story.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </Reveal>

          <Reveal as="aside" className="pf-card pf-profile" delay={100}>
            <div className="pf-profile-head">
              <img src={profilePhoto} alt={profile.name} />
              <div>
                <h3>{profile.name}</h3>
                <span>{a.profileTitle}</span>
              </div>
            </div>
            <dl>
              {a.profileItems.map(([k, v]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
            <a href={cv.href} download={cv.name} className="pf-btn pf-btn-primary pf-btn-block">
              <FiDownload /> {t.common.cv}
            </a>
          </Reveal>
        </div>
      </section>

      <section className="pf-section">
        <div className="pf-container">
          <SectionHeader tag={a.expTag} title={a.expTitle} />
          <div className="pf-exp-list">
            {t.experience.map((e) => (
              <Reveal key={e.role + e.period}>
                <ExperienceItem item={e} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="pf-section">
        <div className="pf-container">
          <SectionHeader tag={a.eduTag} title={a.eduTitle} />
          <div className="pf-exp-list">
            {t.education.map((e) => (
              <Reveal key={e.title}>
                <ExperienceItem
                  item={{ role: e.title, company: e.org, period: e.period, current: true, bullets: [e.desc] }}
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="pf-section">
        <div className="pf-container">
          <SectionHeader tag={a.skillsTag} title={a.skillsTitle} />
          <div className="pf-grid-3">
            {t.skills.map((g, i) => (
              <Reveal className="pf-card pf-skill" key={g.group} delay={i * 50}>
                <h3>{g.group}</h3>
                <div className="pf-chips">
                  {g.items.map((s) => (
                    <span key={s}>{s}</span>
                  ))}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}

export default About;
