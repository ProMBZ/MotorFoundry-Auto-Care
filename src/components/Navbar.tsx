import { useState, useEffect } from 'react';
import { ArrowRight, Menu, X } from 'lucide-react';
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
} from 'motion/react';
import { BRAND } from '../data/business';
import { EASE_OUT_EXPO } from './MotionPrimitives';

export type AppRoute = '/' | '/services' | '/about' | '/contact';

interface NavbarProps {
  currentRoute: AppRoute;
  onNavigate: (route: AppRoute, options?: { service?: string }) => void;
}

const NAV_LINKS: { route: AppRoute; label: string }[] = [
  { route: '/', label: 'Home' },
  { route: '/services', label: 'Services' },
  { route: '/about', label: 'About' },
  { route: '/contact', label: 'Contact' },
];

export function Navbar({ currentRoute, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY, scrollYProgress } = useScroll();

  const scaleX = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 32,
    restDelta: 0.001,
  });

  useMotionValueEvent(scrollY, 'change', (latest) => {
    const isScrolled = latest > 20;
    if (isScrolled !== scrolled) {
      setScrolled(isScrolled);
    }
  });

  useEffect(() => {
    setMobileOpen(false);
  }, [currentRoute]);

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    route: AppRoute,
  ) => {
    e.preventDefault();
    onNavigate(route);
    setMobileOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-200 backdrop-blur-md border-b ${
        scrolled
          ? 'bg-white/98 border-neutral-200 shadow-[0_8px_24px_rgba(20,22,25,0.06)]'
          : 'bg-white/95 border-neutral-200/80'
      }`}
    >
      <motion.div
        className="h-[2px] bg-[#C84E06] origin-left"
        style={{ scaleX }}
        aria-hidden="true"
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="/"
          onClick={(e) => handleLinkClick(e, '/')}
          className="group flex items-center gap-2.5 text-[#141619] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C84E06] rounded-sm"
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
            className="shrink-0 transition-transform duration-200 group-hover:scale-105"
          >
            <path
              d="M12 2L20.66 7V17L12 22L3.34 17V7L12 2Z"
              stroke="#C84E06"
              strokeWidth="2"
            />
            <path
              d="M8.5 15V9L12 12L15.5 9V15"
              stroke="#141619"
              strokeWidth="2"
              strokeLinecap="square"
            />
          </svg>
          <span className="font-display text-2xl font-bold tracking-wide uppercase">
            {BRAND.shortName}
          </span>
        </a>

        {/* Zone 2: Single-line Primary Navigation with Sliding Indicator */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-8"
        >
          {NAV_LINKS.map((link) => {
            const isActive = currentRoute === link.route;
            return (
              <a
                key={link.route}
                href={link.route}
                onClick={(e) => handleLinkClick(e, link.route)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-2 text-sm font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C84E06] rounded-sm ${
                  isActive
                    ? 'text-[#141619]'
                    : 'text-neutral-600 hover:text-[#141619]'
                }`}
              >
                {link.label}
                {isActive && (
                  <motion.span
                    layoutId="navbarActiveUnderline"
                    transition={{
                      type: 'spring',
                      stiffness: 440,
                      damping: 34,
                    }}
                    aria-hidden="true"
                    className="absolute left-0 right-0 -bottom-[1px] h-[2px] bg-[#C84E06]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <motion.button
            type="button"
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.98 }}
            transition={{ duration: 0.15 }}
            onClick={() => onNavigate('/contact')}
            className="group hidden sm:inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-[#C84E06] hover:bg-[#B24304] transition-colors duration-150 rounded-sm whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141619] focus-visible:ring-offset-2 focus-visible:ring-offset-white"
          >
            <span>Book Appointment</span>
            <ArrowRight
              className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </motion.button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 text-[#141619] hover:bg-neutral-100 rounded-sm transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C84E06]"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Animated Mobile Navigation Drawer */}
      <AnimatePresence initial={false}>
        {mobileOpen && (
          <motion.nav
            id="mobile-navigation-drawer"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.24, ease: EASE_OUT_EXPO }}
            className="md:hidden overflow-hidden bg-white border-t border-neutral-200"
          >
            <div className="px-4 py-4 space-y-1">
              {NAV_LINKS.map((link, idx) => {
                const isActive = currentRoute === link.route;
                return (
                  <motion.a
                    key={link.route}
                    href={link.route}
                    onClick={(e) => handleLinkClick(e, link.route)}
                    aria-current={isActive ? 'page' : undefined}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: 0.2,
                      delay: idx * 0.04,
                      ease: EASE_OUT_EXPO,
                    }}
                    className={`flex items-center justify-between px-3 py-3 text-base font-semibold rounded-sm transition-colors ${
                      isActive
                        ? 'bg-[#F6F7F9] text-[#C84E06]'
                        : 'text-neutral-700 hover:text-[#141619] hover:bg-neutral-50'
                    }`}
                  >
                    <span>{link.label}</span>
                  </motion.a>
                );
              })}
              <div className="pt-3 border-t border-neutral-200">
                <button
                  type="button"
                  onClick={() => {
                    onNavigate('/contact');
                    setMobileOpen(false);
                  }}
                  className="w-full py-3 px-4 inline-flex items-center justify-center gap-2 text-sm font-semibold text-white bg-[#C84E06] hover:bg-[#B24304] rounded-sm transition-colors cursor-pointer"
                >
                  <span>Book Appointment</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
