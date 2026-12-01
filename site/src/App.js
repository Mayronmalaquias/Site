import React, { Suspense, lazy, useEffect } from 'react';
import { BrowserRouter as Router, Route, Routes, useLocation } from 'react-router-dom';
import { PreferencesProvider } from './context/Preferences';

// Importando as páginas
import Home from './pages/Home';
import About from './pages/About';
import Projects from './pages/Projects';
import Contact from './pages/Contact';
import CalculadoraIESB from './pages/CalculadoraIESB';
import Pelada from './pages/Pelada';
import References from './pages/References';
import NotFound from './pages/NotFound';

// Página pesada (KaTeX + fontes): carregada só quando alguém abre /beeia.
const BeeiaInside = lazy(() => import('./pages/BeeiaInside'));

// Volta ao topo a cada troca de página (sem isso o SPA mantém o scroll anterior)
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function App() {
  return (
    <PreferencesProvider>
      <Router>
        <ScrollToTop />
        <div className="App">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/calculadora" element={<CalculadoraIESB />} />
            <Route path="/pelada" element={<Pelada />} />
            <Route path="/referencias" element={<References />} />
            <Route
              path="/beeia"
              element={
                <Suspense fallback={null}>
                  <BeeiaInside />
                </Suspense>
              }
            />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </div>
      </Router>
    </PreferencesProvider>
  );
}

export default App;
