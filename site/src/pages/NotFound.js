import React from 'react';
import { Link } from 'react-router-dom';
import { FiArrowLeft } from 'react-icons/fi';
import Layout from '../components/Layout';
import { usePrefs } from '../context/Preferences';

function NotFound() {
  const { t } = usePrefs();
  return (
    <Layout title="404">
      <section className="pf-notfound">
        <span className="pf-notfound-code">404</span>
        <h1>{t.notFound.title}</h1>
        <p>{t.notFound.text}</p>
        <Link to="/" className="pf-btn pf-btn-primary">
          <FiArrowLeft /> {t.notFound.back}
        </Link>
      </section>
    </Layout>
  );
}

export default NotFound;
