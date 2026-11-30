import { useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { Navbar, type AppRoute } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { ServicesPage } from './pages/ServicesPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { EASE_OUT_EXPO } from './components/MotionPrimitives';

function normalizePath(pathname: string): AppRoute {
  if (pathname === '/services') return '/services';
  if (pathname === '/about') return '/about';
  if (pathname === '/contact') return '/contact';
  return '/';
}

function readServiceFromSearch(search: string): string | undefined {
  const params = new URLSearchParams(search);
  return params.get('service') || undefined;
}

export default function App() {
  const [route, setRoute] = useState<AppRoute>(() =>
    normalizePath(window.location.pathname),
  );
  const [preselectedService, setPreselectedService] = useState<string | undefined>(() =>
    readServiceFromSearch(window.location.search),
  );

  useEffect(() => {
    const handlePopState = () => {
      setRoute(normalizePath(window.location.pathname));
      setPreselectedService(readServiceFromSearch(window.location.search));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = (nextRoute: AppRoute, options?: { service?: string }) => {
    const query = options?.service
      ? `?service=${encodeURIComponent(options.service)}`
      : '';
    const nextUrl = `${nextRoute}${query}`;
    window.history.pushState({}, '', nextUrl);
    setRoute(nextRoute);
    setPreselectedService(options?.service);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-white text-[#141619] overflow-x-clip">
        <Navbar currentRoute={route} onNavigate={navigate} />
        <main className="flex-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={route}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
            >
              {route === '/' && <HomePage onNavigate={navigate} />}
              {route === '/services' && <ServicesPage onNavigate={navigate} />}
              {route === '/about' && <AboutPage onNavigate={navigate} />}
              {route === '/contact' && (
                <ContactPage preselectedService={preselectedService} />
              )}
            </motion.div>
          </AnimatePresence>
        </main>
        <Footer onNavigate={navigate} />
      </div>
    </MotionConfig>
  );
}
