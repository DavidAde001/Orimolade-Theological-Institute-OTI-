import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, MotionConfig } from 'motion/react';
import { PageRoute } from './types';
import { ACADEMIC_PROGRAMMES } from './data/institutionData';
import { ThemeProvider } from './context/ThemeContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { ProgrammeDetailModal } from './components/ProgrammeDetailModal';
import { SeoRouteKey } from './config/seoConfig';
import { applyRouteSeoMetadata } from './utils/seoManager';

// Pages
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ProgrammesPage } from './pages/ProgrammesPage';
import { HistoryPage } from './pages/HistoryPage';
import { AdmissionsPage } from './pages/AdmissionsPage';
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage';
import { NotFoundPage } from './pages/NotFoundPage';

function AppContent() {
  const [currentRoute, setCurrentRoute] = useState<PageRoute>('home');
  const [seoRouteKey, setSeoRouteKey] = useState<SeoRouteKey>('home');
  const [selectedProgrammeId, setSelectedProgrammeId] = useState<string | null>(null);
  const [admissionsPreselectedProgId, setAdmissionsPreselectedProgId] = useState<string | undefined>(undefined);
  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState(false);

  useEffect(() => {
    const handleQuotaExceeded = () => setMapsQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', handleQuotaExceeded);
    return () => window.removeEventListener('gmp-quota-exceeded', handleQuotaExceeded);
  }, []);

  useEffect(() => {
    applyRouteSeoMetadata(seoRouteKey);
  }, [seoRouteKey]);

  useEffect(() => {
    const syncRouteFromLocation = () => {
      const rawHash = window.location.hash.replace('#', '').toLowerCase();
      const rawPath = window.location.pathname.replace(/^\/+|\/+$/g, '').toLowerCase();
      const segment = rawHash || rawPath;

      if (segment === 'contact') {
        setCurrentRoute('about');
        setSeoRouteKey('contact');
        setTimeout(() => {
          const el = document.getElementById('contact-section');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }, 120);
        return;
      }

      const validRoutes: PageRoute[] = [
        'home',
        'programmes',
        'history',
        'admissions',
        'about',
        'privacy'
      ];

      if (!segment || segment === 'index.html') {
        setCurrentRoute('home');
        setSeoRouteKey('home');
      } else if (validRoutes.includes(segment as PageRoute)) {
        const route = segment as PageRoute;
        setCurrentRoute(route);
        setSeoRouteKey(route);
      } else {
        setCurrentRoute('not-found');
        setSeoRouteKey('not-found');
      }
    };

    syncRouteFromLocation();
    window.addEventListener('popstate', syncRouteFromLocation);
    window.addEventListener('hashchange', syncRouteFromLocation);
    return () => {
      window.removeEventListener('popstate', syncRouteFromLocation);
      window.removeEventListener('hashchange', syncRouteFromLocation);
    };
  }, []);

  const handleRouteChange = (route: PageRoute, sectionId?: string) => {
    setCurrentRoute(route);

    const isContactTarget = route === 'about' && sectionId === 'contact-section';
    const nextSeoKey: SeoRouteKey = isContactTarget ? 'contact' : route;
    setSeoRouteKey(nextSeoKey);

    const nextPath = isContactTarget ? '/contact' : route === 'home' ? '/' : `/${route}`;
    if (window.location.pathname !== nextPath || window.location.hash) {
      window.history.pushState({}, '', nextPath);
    }

    if (sectionId) {
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
        if (sectionId === 'our-location-section') {
          window.dispatchEvent(new CustomEvent('oti-focus-campus-map'));
        }
      }, 160);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSelectProgramme = (progId: string) => {
    setSelectedProgrammeId(progId);
  };

  const handleApplyFromModal = (progId: string) => {
    setSelectedProgrammeId(null);
    setAdmissionsPreselectedProgId(progId);
    handleRouteChange('admissions');
  };

  const selectedProgramme = ACADEMIC_PROGRAMMES.find((p) => p.id === selectedProgrammeId) || null;

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] dark:bg-[#050811] text-zinc-950 dark:text-slate-100 font-sans antialiased selection:bg-[#E11D48]/15 selection:text-[#BE123C] transition-colors duration-300">
      {mapsQuotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      <Navbar
        currentRoute={currentRoute}
        onRouteChange={handleRouteChange}
        onOpenAdmissions={() => handleRouteChange('admissions')}
      />

      <main className="flex-1" id="main-content">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentRoute}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          >
            {currentRoute === 'home' && (
              <HomePage
                onRouteChange={handleRouteChange}
                onSelectProgramme={handleSelectProgramme}
              />
            )}

            {currentRoute === 'about' && (
              <AboutPage onRouteChange={handleRouteChange} />
            )}

            {currentRoute === 'programmes' && (
              <ProgrammesPage
                onRouteChange={handleRouteChange}
                onSelectProgramme={handleSelectProgramme}
              />
            )}

            {currentRoute === 'history' && (
              <HistoryPage onRouteChange={handleRouteChange} />
            )}

            {currentRoute === 'admissions' && (
              <AdmissionsPage
                onRouteChange={handleRouteChange}
                preselectedProgrammeId={admissionsPreselectedProgId}
              />
            )}

            {currentRoute === 'privacy' && (
              <PrivacyPolicyPage onRouteChange={handleRouteChange} />
            )}

            {currentRoute === 'not-found' && (
              <NotFoundPage onRouteChange={handleRouteChange} />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer
        onRouteChange={handleRouteChange}
        onSelectProgramme={handleSelectProgramme}
      />

      <ProgrammeDetailModal
        programme={selectedProgramme}
        onClose={() => setSelectedProgrammeId(null)}
        onApplyForProgramme={handleApplyFromModal}
      />
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ThemeProvider>
        <AppContent />
      </ThemeProvider>
    </MotionConfig>
  );
}
