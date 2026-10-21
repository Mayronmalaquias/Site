import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiArrowRight } from 'react-icons/fi';
import Layout, { Reveal } from '../components/Layout';
import { ProjectCard, SectionHeader } from '../components/Blocks';
import { usePrefs } from '../context/Preferences';

const FILTERS = ['all', 'data', 'web', 'ai', 'security'];

function Projects() {
  const { t } = usePrefs();
  const p = t.projects;
  const [active, setActive] = useState('all');

  const visible = p.items.filter((item) => active === 'all' || item.cats.includes(active));

  return (
    <Layout title={t.nav.projects}>
      <section className="pf-page-hero">
        <div className="pf-container">
          <span className="pf-tag">{p.tag}</span>
          <h1>{p.title}</h1>
          <p className="pf-lead">{p.sub}</p>
        </div>
      </section>

      <section className="pf-section pf-section-tight">
        <div className="pf-container">
          <div className="pf-filters" role="group" aria-label="Filtro">
            {FILTERS.map((f) => (
              <button
                key={f}
                type="button"
                className={active === f ? 'is-active' : ''}
                aria-pressed={active === f}
                onClick={() => setActive(f)}
              >
                {p.filters[f]}
                <span>{f === 'all' ? p.items.length : p.items.filter((i) => i.cats.includes(f)).length}</span>
              </button>
            ))}
          </div>

          <div className="pf-grid-2 pf-projects-grid">
            {visible.map((item) => (
              <Reveal key={item.id} className={item.id === 'beeia' ? 'pf-span-2' : ''}>
                <ProjectCard project={item} withPhoto={item.id === 'beeia'} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="pf-section">
        <div className="pf-container">
          <SectionHeader tag={p.toolsTag} title={p.toolsTitle} />
          <div className="pf-grid-2">
            {p.tools.map((tool) => (
              <Link key={tool.to} to={tool.to} className="pf-card pf-tool">
                <div>
                  <h3>{tool.title}</h3>
                  <p>{tool.desc}</p>
                </div>
                <FiArrowRight />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}

export default Projects;
