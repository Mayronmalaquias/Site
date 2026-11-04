import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { FaGithub, FaLinkedinIn, FaWhatsapp } from 'react-icons/fa';
import { FiMail, FiMenu, FiMoon, FiSun, FiX } from 'react-icons/fi';
import { usePrefs } from '../context/Preferences';
import { profile } from '../i18n/content';
import cvBR from '../assets/pdf/Mayron Malaquias BR.pdf';
import cvEN from '../assets/pdf/Mayron Malaquias EN.pdf';
import '../assets/css/portfolio.css';

export const cvFiles = {
  pt: { href: cvBR, name: 'Mayron_Malaquias_BR.pdf' },
  en: { href: cvEN, name: 'Mayron_Malaquias_EN.pdf' },
};

export const socials = [
  { key: 'linkedin', href: profile.linkedin, icon: <FaLinkedinIn />, label: 'LinkedIn' },
  { key: 'github', href: profile.github, icon: <FaGithub />, label: 'GitHub' },
  { key: 'whatsapp', href: profile.whatsapp, icon: <FaWhatsapp />, label: 'WhatsApp' },
  { key: 'email', href: `mailto:${profile.email}`, icon: <FiMail />, label: 'Email' },
];

// Revela o conteúdo quando entra na tela. Sem IntersectionObserver, mostra direto.
export function Reveal({ as: Tag = 'div', className = '', delay = 0, children, ...rest }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || !('IntersectionObserver' in window)) {
      setShown(true);
      return undefined;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { rootMargin: '0px 0px -8% 0px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <Tag
      ref={ref}
      className={`pf-reveal ${shown ? 'is-shown' : ''} ${className}`}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
      {...rest}
    >
      {children}
    </Tag>
  );
}

function Navbar() {
  const { t, lang, theme, toggleLang, toggleTheme } = usePrefs();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    { to: '/', label: t.nav.home, end: true },
    { to: '/about', label: t.nav.about },
    { to: '/projects', label: t.nav.projects },
    { to: '/contact', label: t.nav.contact },
  ];

  return (
    <header className={`pf-nav ${scrolled ? 'is-scrolled' : ''} ${open ? 'is-open' : ''}`}>
      <div className="pf-nav-inner">
        <Link to="/" className="pf-logo" aria-label="mirondev — início">
          <span className="pf-logo-mark">M</span>
          <span>
            miron<span className="pf-logo-accent">dev</span>
          </span>
        </Link>

        <nav className="pf-nav-links" aria-label="Principal">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.end}>
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="pf-nav-actions">
          <button
            type="button"
            className="pf-lang"
            onClick={toggleLang}
            aria-label={t.nav.lang}
            title={t.nav.lang}
          >
            <span className={lang === 'pt' ? 'is-active' : ''}>PT</span>
            <span className={lang === 'en' ? 'is-active' : ''}>EN</span>
          </button>
          <button
            type="button"
            className="pf-icon-btn"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? t.nav.toLight : t.nav.toDark}
            title={theme === 'dark' ? t.nav.toLight : t.nav.toDark}
          >
            {theme === 'dark' ? <FiSun /> : <FiMoon />}
          </button>
          <button
            type="button"
            className="pf-icon-btn pf-burger"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="pf-mobile-menu"
            aria-label={open ? t.nav.close : t.nav.menu}
          >
            {open ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </div>

      <nav id="pf-mobile-menu" className="pf-mobile-menu" aria-label="Mobile">
        {links.map((l) => (
          <NavLink key={l.to} to={l.to} end={l.end}>
            {l.label}
          </NavLink>
        ))}
      </nav>
    </header>
  );
}

function Footer() {
  const { t } = usePrefs();
  return (
    <footer className="pf-footer">
      <div className="pf-container pf-footer-inner">
        <div className="pf-footer-brand">
          <Link to="/" className="pf-logo">
            <span className="pf-logo-mark">M</span>
            <span>
              miron<span className="pf-logo-accent">dev</span>
            </span>
          </Link>
          <p>{t.footer.tagline}</p>
          <div className="pf-socials">
            {socials.map((s) => (
              <a key={s.key} href={s.href} target="_blank" rel="noreferrer" aria-label={s.label}>
                {s.icon}
              </a>
            ))}
          </div>
        </div>

        <div className="pf-footer-cols">
          <div>
            <h4>Menu</h4>
            <Link to="/">{t.nav.home}</Link>
            <Link to="/about">{t.nav.about}</Link>
            <Link to="/projects">{t.nav.projects}</Link>
            <Link to="/contact">{t.nav.contact}</Link>
          </div>
          <div>
            <h4>{t.footer.tools}</h4>
            <Link to="/calculadora">{t.footer.calc}</Link>
            <Link to="/pelada">{t.footer.pelada}</Link>
            <Link to="/referencias">{t.footer.refs}</Link>
          </div>
        </div>
      </div>
      <div className="pf-container pf-footer-bottom">
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <span>{t.footer.rights}</span>
      </div>
    </footer>
  );
}

export default function Layout({ title, children }) {
  const { t } = usePrefs();

  useEffect(() => {
    document.title = title ? `${title} · ${profile.name}` : t.meta.title;
  }, [title, t]);

  useEffect(() => {
    document.body.classList.add('pf-body');
    return () => document.body.classList.remove('pf-body');
  }, []);

  return (
    <div className="pf">
      <a href="#main-content" className="pf-skip">
        {t.nav.skip}
      </a>
      <Navbar />
      <main id="main-content">{children}</main>
      <Footer />
    </div>
  );
}
