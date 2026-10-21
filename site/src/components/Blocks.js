import React from 'react';
import { FiArrowUpRight, FiGithub } from 'react-icons/fi';
import { usePrefs } from '../context/Preferences';
import beeiaPhoto from '../assets/img/beeia-reboot.jpg';

export function SectionHeader({ tag, title, sub, align = 'left' }) {
  return (
    <div className={`pf-section-header ${align === 'center' ? 'is-center' : ''}`}>
      <span className="pf-tag">{tag}</span>
      <h2>{title}</h2>
      {sub && <p>{sub}</p>}
    </div>
  );
}

export function ExperienceItem({ item }) {
  return (
    <article className="pf-exp">
      <div className="pf-exp-rail" aria-hidden="true">
        <span className={`pf-exp-dot ${item.current ? 'is-current' : ''}`} />
      </div>
      <div className="pf-exp-body">
        <div className="pf-exp-head">
          <div>
            <h3>{item.role}</h3>
            <p className="pf-exp-company">{item.company}</p>
          </div>
          <span className="pf-exp-period">{item.period}</span>
        </div>
        {item.bullets && (
          <ul>
            {item.bullets.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        )}
        {item.stack && (
          <div className="pf-chips">
            {item.stack.map((s) => (
              <span key={s}>{s}</span>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}

export function ProjectCard({ project, withPhoto = false }) {
  const { t } = usePrefs();
  const isCode = project.linkType === 'code';

  return (
    <article className={`pf-project ${project.featured ? 'is-featured' : ''} ${withPhoto ? 'has-photo' : ''}`}>
      {withPhoto && (
        <div className="pf-project-photo">
          <img src={beeiaPhoto} alt="" loading="lazy" />
        </div>
      )}
      <div className="pf-project-body">
        <div className="pf-project-top">
          <span className={`pf-pill tone-${project.tone}`}>{project.label}</span>
        </div>
        <h3>{project.title}</h3>
        <p className="pf-project-headline">{project.headline}</p>
        <p className="pf-project-desc">{project.desc}</p>

        <div className="pf-project-metrics">
          {project.metrics.map((m) => (
            <div key={m.label}>
              <strong>{m.val}</strong>
              <span>{m.label}</span>
            </div>
          ))}
        </div>

        <div className="pf-chips">
          {project.stack.map((s) => (
            <span key={s}>{s}</span>
          ))}
        </div>

        {project.link ? (
          <a href={project.link} target="_blank" rel="noreferrer" className="pf-project-link">
            {isCode ? <FiGithub /> : null}
            {isCode ? t.common.viewCode : t.common.viewProject}
            <FiArrowUpRight />
          </a>
        ) : (
          <span className="pf-project-link is-disabled">{project.note || t.projects.internal}</span>
        )}
      </div>
    </article>
  );
}
