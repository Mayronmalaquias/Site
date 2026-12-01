import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FiActivity,
  FiArrowRight,
  FiArrowUpRight,
  FiBookOpen,
  FiCheck,
  FiCode,
  FiCopy,
  FiDownload,
  FiGithub,
  FiGitMerge,
  FiSearch,
  FiX,
} from 'react-icons/fi';
import Layout, { Reveal } from '../components/Layout';
import { SectionHeader } from '../components/Blocks';
import { usePrefs } from '../context/Preferences';
import { references, refsUi, tcc } from '../i18n/references';
import '../assets/css/references.css';

const TOPICS = ['all', 'honeypots', 'ml', 'deep', 'llm', 'eval', 'cti', 'networks', 'data', 'tools'];
// Filtro de origem: onde a obra é citada (artigo, banner) ou complementar (nenhum dos dois).
const SOURCES = ['all', 'article', 'banner', 'extra'];
const GROUPS = ['article', 'methods', 'tool', 'extra'];

const matchesSource = (r, s) => (s === 'extra' ? r.cited.length === 0 : r.cited.includes(s));

// Numeração fixa (01, 02…) para a referência não mudar de número ao filtrar.
const numbered = references.map((r, i) => ({ ...r, n: String(i + 1).padStart(2, '0') }));

const normalize = (s) =>
  (s || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '');

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // Fallback para navegador sem Clipboard API / contexto não seguro
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(area);
    return ok;
  }
}

function CopyButton({ text, ui }) {
  const [done, setDone] = useState(false);
  const onClick = async () => {
    if (await copyText(text)) {
      setDone(true);
      setTimeout(() => setDone(false), 1800);
    }
  };
  return (
    <button type="button" className={`pf-ref-copy ${done ? 'is-done' : ''}`} onClick={onClick}>
      {done ? <FiCheck /> : <FiCopy />}
      <span aria-live="polite">{done ? ui.copied : ui.copy}</span>
    </button>
  );
}

function RefCard({ item, ui, lang }) {
  const text = item[lang];
  return (
    <article className={`pf-ref src-${item.source}`} id={`ref-${item.id}`}>
      <div className="pf-ref-side" aria-hidden="true">
        <span className="pf-ref-num">{item.n}</span>
        {item.year && <span className="pf-ref-year">{item.year}</span>}
      </div>

      <div className="pf-ref-main">
        <div className="pf-ref-top">
          <span className="pf-pill">{ui.kinds[item.kind]}</span>
          {item.year && <span className="pf-ref-year-inline">{item.year}</span>}
          <span className="pf-ref-cites">
            {(item.cited.length ? item.cited : ['extra']).map((c) => (
              <span key={c} className={`pf-ref-src src-${c}`}>
                {ui.cites[c]}
              </span>
            ))}
          </span>
        </div>

        <h3>{item.title}</h3>
        <p className="pf-ref-meta">
          <strong>{item.authors}</strong>
          <span> · {item.venue}</span>
        </p>

        <div className="pf-ref-blocks">
          <div>
            <h4>
              <FiBookOpen /> {ui.summary}
            </h4>
            <p>{text.summary}</p>
          </div>
          <div>
            <h4>
              <FiGitMerge /> {ui.relation}
            </h4>
            <p>{text.relation}</p>
          </div>
          <div>
            <h4>
              <FiCode /> {ui.usage}
            </h4>
            <p>{text.usage}</p>
          </div>
        </div>

        <details className="pf-ref-cite">
          <summary>{ui.cite}</summary>
          <div>
            <p>{item.abnt}</p>
            <CopyButton text={item.abnt} ui={ui} />
          </div>
        </details>

        <div className="pf-ref-foot">
          <div className="pf-chips">
            {item.topics.map((t) => (
              <span key={t}>{ui.topics[t]}</span>
            ))}
          </div>
          <div className="pf-ref-links">
            {item.doi && <code className="pf-ref-doi">doi:{item.doi}</code>}
            <a href={item.url} target="_blank" rel="noreferrer" className="pf-project-link">
              {ui.open} <FiArrowUpRight />
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}

function References() {
  const { lang } = usePrefs();
  const ui = refsUi[lang];
  const [query, setQuery] = useState('');
  const [topic, setTopic] = useState('all');
  const [source, setSource] = useState('all');

  const counts = useMemo(() => {
    const c = { total: references.length };
    GROUPS.forEach((g) => {
      c[g] = references.filter((r) => r.source === g).length;
    });
    SOURCES.slice(1).forEach((s) => {
      c[`cited-${s}`] = references.filter((r) => matchesSource(r, s)).length;
    });
    return c;
  }, []);

  const filtered = useMemo(() => {
    const q = normalize(query.trim());
    return numbered.filter((r) => {
      if (topic !== 'all' && !r.topics.includes(topic)) return false;
      if (source !== 'all' && !matchesSource(r, source)) return false;
      if (!q) return true;
      const text = r[lang];
      const hay = normalize(
        [r.title, r.authors, r.venue, r.year, text.summary, text.relation, text.usage, ...r.topics.map((x) => ui.topics[x])].join(' ')
      );
      return hay.includes(q);
    });
  }, [query, topic, source, lang, ui]);

  const hasFilter = query || topic !== 'all' || source !== 'all';
  const clear = () => {
    setQuery('');
    setTopic('all');
    setSource('all');
  };

  return (
    <Layout title={ui.pageTitle}>
      <section className="pf-page-hero pf-refs-hero">
        <div className="pf-container">
          <span className="pf-tag">{ui.tag}</span>
          <h1>{ui.title}</h1>
          <p className="pf-lead">{ui.lead}</p>

          <p className="pf-refs-qr">
            <span className="pf-pulse" aria-hidden="true" />
            {ui.qr}
          </p>

          <div className="pf-refs-work">
            <p className="pf-refs-work-title">{tcc.title}</p>
            <dl>
              <div>
                <dt>{lang === 'pt' ? 'Autores' : 'Authors'}</dt>
                <dd>{tcc.authors}</dd>
              </div>
              <div>
                <dt>{ui.advisor}</dt>
                <dd>{tcc.advisor}</dd>
              </div>
              <div>
                <dt>IESB</dt>
                <dd>{tcc.school.replace('Centro Universitário IESB — ', '')}</dd>
              </div>
            </dl>
            <ul className="pf-refs-numbers">
              {tcc.numbers.map((n) => (
                <li key={n.pt}>
                  <strong>{lang === 'pt' ? n.val : n.valEn}</strong>
                  <span>{n[lang]}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="pf-actions">
            <a href={tcc.pdf} className="pf-btn pf-btn-primary" target="_blank" rel="noreferrer">
              <FiDownload /> {ui.pdf}
            </a>
            <Link to="/beeia" className="pf-btn pf-btn-ghost">
              <FiActivity /> {ui.inside}
            </Link>
            <a href={tcc.repo} className="pf-btn pf-btn-ghost" target="_blank" rel="noreferrer">
              <FiGithub /> {ui.repo}
            </a>
            <Link to="/projects" className="pf-btn pf-btn-ghost">
              {ui.project} <FiArrowRight />
            </Link>
          </div>
        </div>
      </section>

      <section className="pf-section pf-section-tight">
        <div className="pf-container">
          <div className="pf-stats pf-refs-stats">
            {['total', ...SOURCES.slice(1)].map((k) => (
              <div className="pf-stat" key={k}>
                <strong>{k === 'total' ? counts.total : counts[`cited-${k}`]}</strong>
                <span>{ui.stats[k]}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="pf-section pf-section-tight">
        <div className="pf-container">
          <div className="pf-refs-toolbar">
            <label className="pf-refs-search">
              <FiSearch aria-hidden="true" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={ui.search}
                aria-label={ui.searchLabel}
              />
              {query && (
                <button type="button" onClick={() => setQuery('')} aria-label={ui.clear}>
                  <FiX />
                </button>
              )}
            </label>

            <div className="pf-filters" role="group" aria-label={ui.topicLabel}>
              {TOPICS.map((f) => (
                <button
                  key={f}
                  type="button"
                  className={topic === f ? 'is-active' : ''}
                  aria-pressed={topic === f}
                  onClick={() => setTopic(f)}
                >
                  {ui.topics[f]}
                  <span>{f === 'all' ? references.length : references.filter((r) => r.topics.includes(f)).length}</span>
                </button>
              ))}
            </div>

            <div className="pf-refs-sources" role="group" aria-label={ui.sourceLabel}>
              {SOURCES.map((s) => (
                <button
                  key={s}
                  type="button"
                  className={`src-${s} ${source === s ? 'is-active' : ''}`}
                  aria-pressed={source === s}
                  onClick={() => setSource(s)}
                >
                  {ui.sources[s]}
                </button>
              ))}
            </div>
          </div>

          {filtered.length === 0 && (
            <div className="pf-card pf-refs-empty">
              <p>{ui.empty}</p>
              <button type="button" className="pf-btn pf-btn-ghost" onClick={clear}>
                {ui.clear}
              </button>
            </div>
          )}

          {GROUPS.map((g) => {
            const items = filtered.filter((r) => r.source === g);
            if (!items.length) return null;
            return (
              <div className="pf-refs-group" key={g}>
                <div className="pf-refs-group-head">
                  <SectionHeader tag={`${items.length} / ${counts[g]}`} title={ui.sections[g].title} sub={ui.sections[g].sub} />
                </div>
                <div className="pf-refs-list">
                  {items.map((item) => (
                    <Reveal key={item.id}>
                      <RefCard item={item} ui={ui} lang={lang} />
                    </Reveal>
                  ))}
                </div>
              </div>
            );
          })}

          {hasFilter && filtered.length > 0 && (
            <div className="pf-refs-clear">
              <button type="button" className="pf-link-arrow" onClick={clear}>
                <FiX /> {ui.clear}
              </button>
            </div>
          )}
        </div>
      </section>

      <section className="pf-section">
        <div className="pf-container">
          <div className="pf-card pf-refs-citetcc">
            <div>
              <span className="pf-tag">ABNT</span>
              <h2>{ui.citeTcc}</h2>
              <p className="pf-refs-citetcc-sub">{ui.citeTccSub}</p>
            </div>
            <blockquote>{tcc.abnt}</blockquote>
            <CopyButton text={tcc.abnt} ui={ui} />
          </div>
          <p className="pf-refs-note">{ui.note}</p>
        </div>
      </section>
    </Layout>
  );
}

export default References;
