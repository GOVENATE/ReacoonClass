// App.js
import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';

import DuoNavbar from './components/DuoNavbar';
import DuoHero from './components/DuoHero';
import DuoFeatures from './components/DuoFeatures';
import DuoSubjects from './components/DuoSubjects';
import DuoTestimonials from './components/DuoTestimonials';
import DuoCTA from './components/DuoCTA';
import DuoFooter from './components/DuoFooter';
import About from './components/About';
import Cv from './components/Cv';
import Schools from './components/Schools';
import ContactSection from './components/ContactSection';
import Policies from './components/Policies';
import Subjects from './components/Subjects';
import Donaciones from './components/Donaciones';

// Componente que hace scroll al top en cada cambio de ruta
const ScrollToTop = () => {
  const { pathname } = useLocation();
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const App = () => {
  return (
    <Router>
      {/* Layout general en columna y altura mínima completa */}
      <div className="flex flex-col min-h-screen font-sans bg-white">
        <DuoNavbar />
        <ScrollToTop />

        {/* Contenido principal con crecimiento flexible */}
        <main className="flex-grow">
          <Routes>
            <Route
              path="/"
              element={
                <>
                  <DuoHero />
                  <DuoFeatures />
                  <DuoSubjects />
                  <DuoTestimonials />
                  <DuoCTA />
                </>
              }
            />
            <Route path="/about" element={<About />} />
            <Route path="/cv" element={<Cv />} />
            <Route path="/schools" element={<Schools />} />
            <Route path="/contact" element={<ContactSection />} />
            <Route path="/policies" element={<Policies />} />
            <Route path="/subjects" element={<Subjects />} />
            <Route path="/donaciones" element={<Donaciones />} />
          </Routes>
        </main>

        {/* Footer siempre visible al fondo */}
        <DuoFooter />
      </div>
    </Router>
  );
};

export default App;
