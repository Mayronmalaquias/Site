import React, { useState } from 'react';
import { FaGithub, FaLinkedinIn, FaWhatsapp } from 'react-icons/fa';
import { FiArrowUpRight, FiCheck, FiCopy, FiDownload, FiMail, FiSend } from 'react-icons/fi';
import Layout, { Reveal, cvFiles } from '../components/Layout';
import { usePrefs } from '../context/Preferences';
import { profile } from '../i18n/content';

function Contact() {
  const { t } = usePrefs();
  const c = t.contact;
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);
  const [copied, setCopied] = useState(false);

  const channels = [
    { key: 'email', icon: <FiMail />, title: c.channels.email, value: profile.email, href: `mailto:${profile.email}` },
    { key: 'whatsapp', icon: <FaWhatsapp />, title: c.channels.whatsapp, value: profile.phone, href: profile.whatsapp },
    { key: 'linkedin', icon: <FaLinkedinIn />, title: c.channels.linkedin, value: 'in/mayronn', href: profile.linkedin },
    { key: 'github', icon: <FaGithub />, title: c.channels.github, value: 'Mayronmalaquias', href: profile.github },
  ];

  const update = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = `${c.subject} — ${form.name}`;
    const body = `${c.name}: ${form.name}\n${c.email}: ${form.email}\n\n${form.message}`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
    setForm({ name: '', email: '', message: '' });
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard bloqueado: o link mailto continua disponível */
    }
  };

  return (
    <Layout title={t.nav.contact}>
      <section className="pf-page-hero">
        <div className="pf-container">
          <span className="pf-tag">{c.tag}</span>
          <h1>{c.title}</h1>
          <p className="pf-lead">{c.sub}</p>
        </div>
      </section>

      <section className="pf-section pf-section-tight">
        <div className="pf-container pf-contact-grid">
          <div className="pf-contact-side">
            <h2 className="pf-h3">{c.channelsTitle}</h2>
            <div className="pf-channels">
              {channels.map((ch, i) => (
                <Reveal key={ch.key} delay={i * 60}>
                  <a href={ch.href} target="_blank" rel="noreferrer" className={`pf-channel ch-${ch.key}`}>
                    <span className="pf-channel-icon">{ch.icon}</span>
                    <span className="pf-channel-text">
                      <strong>{ch.title}</strong>
                      <span>{ch.value}</span>
                    </span>
                    <FiArrowUpRight className="pf-channel-arrow" />
                  </a>
                </Reveal>
              ))}
            </div>

            <button type="button" className="pf-copy" onClick={copyEmail}>
              {copied ? <FiCheck /> : <FiCopy />}
              {copied ? c.copied : `${c.copy} ${profile.email}`}
            </button>

            <h2 className="pf-h3">{c.cvTitle}</h2>
            <div className="pf-cv-row">
              {[
                { lang: 'pt', code: 'PT', title: c.cvPt, sub: c.cvPtSub },
                { lang: 'en', code: 'EN', title: c.cvEn, sub: c.cvEnSub },
              ].map((cv) => (
                <a key={cv.lang} href={cvFiles[cv.lang].href} download={cvFiles[cv.lang].name} className="pf-cv">
                  <span className="pf-cv-code">{cv.code}</span>
                  <span className="pf-cv-text">
                    <strong>{cv.title}</strong>
                    <span>{cv.sub}</span>
                  </span>
                  <FiDownload />
                </a>
              ))}
            </div>

            <p className="pf-availability">
              <span className="pf-pulse" />
              {c.response}
            </p>
          </div>

          <Reveal className="pf-card pf-form-card" delay={100}>
            <h2 className="pf-h3">{c.formTitle}</h2>
            <p className="pf-form-sub">{c.formSub}</p>

            {sent ? (
              <div className="pf-form-success" role="status">
                <span className="pf-success-icon">
                  <FiCheck />
                </span>
                <h3>{c.sentTitle}</h3>
                <p>{c.sentText}</p>
                <button type="button" className="pf-btn pf-btn-ghost" onClick={() => setSent(false)}>
                  {c.again}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="pf-form">
                <label>
                  <span>{c.name}</span>
                  <input type="text" placeholder={c.namePh} value={form.name} onChange={update('name')} required autoComplete="name" />
                </label>
                <label>
                  <span>{c.email}</span>
                  <input type="email" placeholder={c.emailPh} value={form.email} onChange={update('email')} required autoComplete="email" />
                </label>
                <label>
                  <span>{c.message}</span>
                  <textarea placeholder={c.messagePh} value={form.message} onChange={update('message')} required rows={6} />
                </label>
                <button type="submit" className="pf-btn pf-btn-primary pf-btn-block">
                  <FiSend /> {c.send}
                </button>
              </form>
            )}
          </Reveal>
        </div>
      </section>
    </Layout>
  );
}

export default Contact;
