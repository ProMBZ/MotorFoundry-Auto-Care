import { useEffect, useState } from 'react';
import {
  ArrowRight,
  FileCheck2,
  SearchCheck,
  Wrench,
  ShieldCheck,
  Phone,
  Check,
  Clock,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  BRAND,
  FAQS,
  HERO_SHOWCASE_FRAMES,
  HOW_IT_WORKS,
  TRUST_PILLARS,
  WHY_CHOOSE_US,
  WORKSHOP_GALLERY,
} from '../data/business';
import { SERVICES } from '../data/services';
import { ResponsivePhoto } from '../components/ResponsivePhoto';
import { FaqAccordion } from '../components/FaqAccordion';
import {
  EASE_OUT_EXPO,
  ParallaxFrame,
  ScrollReveal,
} from '../components/MotionPrimitives';
import type { AppRoute } from '../components/Navbar';

interface HomePageProps {
  onNavigate: (route: AppRoute, options?: { service?: string }) => void;
}

const TRUST_ICONS = {
  FileCheck2,
  SearchCheck,
  Wrench,
  ShieldCheck,
};

export function HomePage({ onNavigate }: HomePageProps) {
  const featuredServices = SERVICES.slice(0, 2);
  const additionalServices = SERVICES.slice(2);

  const [activeHeroIdx, setActiveHeroIdx] = useState(0);
  const [heroAutoPlay, setHeroAutoPlay] = useState(true);
  const [quickService, setQuickService] = useState('');

  useEffect(() => {
    if (!heroAutoPlay) return;
    const timer = window.setInterval(() => {
      setActiveHeroIdx((prev) => (prev + 1) % HERO_SHOWCASE_FRAMES.length);
    }, 5500);
    return () => window.clearInterval(timer);
  }, [heroAutoPlay]);

  const activeFrame = HERO_SHOWCASE_FRAMES[activeHeroIdx];

  const handleQuickBookSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onNavigate('/contact', quickService ? { service: quickService } : undefined);
  };

  return (
    <div className="bg-white text-[#141619]">
      {/* 1. HIGH-CONVERTING WHITE ARCHITECTURAL HERO */}
      <section className="relative bg-white overflow-hidden border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12 sm:pt-14 sm:pb-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Copy & Conversion Bar */}
            <div className="lg:col-span-6 space-y-6">
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, ease: EASE_OUT_EXPO }}
                className="flex items-center gap-3 text-xs sm:text-sm font-semibold text-[#C84E06]"
              >
                <span className="w-7 h-[2px] bg-[#C84E06]" aria-hidden="true" />
                <span>{BRAND.name} · {BRAND.tagline}</span>
              </motion.div>

              <h1
                className="font-display font-bold tracking-tight text-[#141619] uppercase leading-[0.95]"
                style={{
                  fontSize: 'clamp(2.9rem, 5.4vw, 4.75rem)',
                  textWrap: 'balance',
                }}
              >
                <span className="block overflow-hidden">
                  <motion.span
                    className="block"
                    initial={{ y: '100%', opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.48, delay: 0.05, ease: EASE_OUT_EXPO }}
                  >
                    Expert Auto Care.
                  </motion.span>
                </span>
                <span className="block overflow-hidden">
                  <motion.span
                    className="block text-[#C84E06]"
                    initial={{ y: '100%', opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.48, delay: 0.13, ease: EASE_OUT_EXPO }}
                  >
                    Done Right.
                  </motion.span>
                </span>
              </h1>

              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.42, delay: 0.18, ease: EASE_OUT_EXPO }}
                className="text-base sm:text-lg text-neutral-600 leading-relaxed max-w-xl"
              >
                Clear written estimates before work begins, verified root-cause
                diagnostics, and dependable repairs for everyday American drivers—without
                the guesswork or surprise shop bills.
              </motion.p>

              {/* High-Converting Inline Service Picker + Primary CTA */}
              <motion.form
                onSubmit={handleQuickBookSubmit}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.42, delay: 0.24, ease: EASE_OUT_EXPO }}
                className="bg-[#F6F7F9] border border-neutral-200 rounded-sm p-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-2 max-w-xl"
              >
                <label htmlFor="hero-quick-service" className="sr-only">
                  Select a service needed
                </label>
                <select
                  id="hero-quick-service"
                  value={quickService}
                  onChange={(e) => setQuickService(e.target.value)}
                  className="flex-1 bg-white border border-neutral-200 rounded-sm px-3.5 py-3 text-sm font-medium text-[#141619] focus:outline-none focus:ring-2 focus:ring-[#C84E06] cursor-pointer min-w-0"
                >
                  <option value="">What does your vehicle need?</option>
                  {SERVICES.map((svc) => (
                    <option key={svc.id} value={svc.name}>
                      {svc.name}
                    </option>
                  ))}
                </select>
                <motion.button
                  type="submit"
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.98 }}
                  className="group inline-flex items-center justify-center gap-2 px-6 py-3 text-sm sm:text-base font-semibold text-white bg-[#C84E06] hover:bg-[#B24304] rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141619] focus-visible:ring-offset-2"
                >
                  <span>Book Appointment</span>
                  <ArrowRight
                    className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </motion.button>
              </motion.form>

              {/* Secondary Exploration + Direct Service Desk Info */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.45, delay: 0.3 }}
                className="flex flex-wrap items-center gap-x-8 gap-y-4 pt-2 text-sm"
              >
                <button
                  type="button"
                  onClick={() => onNavigate('/services')}
                  className="group inline-flex items-center gap-1.5 font-semibold text-[#141619] hover:text-[#C84E06] transition-colors cursor-pointer"
                >
                  <span>Explore Our Services</span>
                  <ArrowRight
                    className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </button>

                <a
                  href={BRAND.phoneHref}
                  className="group inline-flex items-center gap-2 text-neutral-700 hover:text-[#C84E06] transition-colors tabular-nums"
                >
                  <Phone
                    className="w-4 h-4 text-[#C84E06] shrink-0"
                    aria-hidden="true"
                  />
                  <span className="font-semibold text-[#141619] group-hover:text-[#C84E06]">
                    {BRAND.phoneDisplay}
                  </span>
                </a>

                <div className="inline-flex items-center gap-2 text-neutral-600 tabular-nums">
                  <Clock
                    className="w-4 h-4 text-[#C84E06] shrink-0"
                    aria-hidden="true"
                  />
                  <span>Mon–Fri 7:30 AM – 6:00 PM</span>
                </div>
              </motion.div>
            </div>

            {/* Right Interactive Workshop Visual Stage */}
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.1, ease: EASE_OUT_EXPO }}
              className="lg:col-span-6 bg-[#F6F7F9] border border-neutral-200 rounded-sm p-2.5 sm:p-3 space-y-2.5"
            >
              <div className="relative aspect-[16/11] w-full rounded-sm overflow-hidden bg-neutral-200">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeFrame.id}
                    initial={{ opacity: 0, scale: 1.03 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.42, ease: EASE_OUT_EXPO }}
                    className="absolute inset-0"
                  >
                    <ResponsivePhoto
                      src={activeFrame.imageUrl}
                      alt={activeFrame.imageAlt}
                      loading="eager"
                      fetchPriority="high"
                      className="w-full h-full object-cover object-center"
                    />
                  </motion.div>
                </AnimatePresence>

                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/85 via-black/40 to-transparent pointer-events-none"
                />
                <div className="absolute bottom-0 inset-x-0 p-4 sm:p-5 text-white">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#F59E0B]">
                    {activeFrame.bayTag}
                  </p>
                  <p className="text-xs sm:text-sm text-neutral-100 mt-0.5 max-w-md">
                    {activeFrame.caption}
                  </p>
                </div>
              </div>

              {/* Light-Themed 3-Station Preview Switcher */}
              <div
                role="tablist"
                aria-label="Workshop showcase views"
                className="grid grid-cols-3 gap-2"
              >
                {HERO_SHOWCASE_FRAMES.map((frame, idx) => {
                  const isActive = idx === activeHeroIdx;
                  return (
                    <button
                      key={frame.id}
                      role="tab"
                      type="button"
                      aria-selected={isActive}
                      onClick={() => {
                        setHeroAutoPlay(false);
                        setActiveHeroIdx(idx);
                      }}
                      className={`relative text-left px-3 py-2.5 rounded-sm border transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C84E06] ${
                        isActive
                          ? 'bg-white border-neutral-300 text-[#141619] shadow-xs'
                          : 'bg-[#ECEFF3] border-transparent text-neutral-600 hover:text-[#141619] hover:bg-white/70'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="heroStageTabBar"
                          transition={{
                            type: 'spring',
                            stiffness: 420,
                            damping: 34,
                          }}
                          aria-hidden="true"
                          className="absolute top-0 left-0 right-0 h-[2px] bg-[#C84E06]"
                        />
                      )}
                      <span className="block font-mono text-[11px] sm:text-xs font-medium truncate">
                        {frame.tabLabel}
                      </span>
                    </button>
                  );
                })}
              </div>
            </motion.div>
          </div>
        </div>

        {/* Bottom Commitment Strip */}
        <div className="border-t border-neutral-200 bg-[#F6F7F9]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-8 text-sm">
              {[
                'Written estimates before repair',
                'Root-cause electronic & lift testing',
                'OE-spec components & synthetic fluids',
                'Domestic, Asian & European vehicles',
              ].map((item, idx) => (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: 0.28 + idx * 0.05 }}
                  className="flex items-center gap-2.5 text-[#141619] font-medium"
                >
                  <Check
                    className="w-4 h-4 text-[#C84E06] shrink-0"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2. TRUST SECTION — Crisp White Editorial Standards */}
      <section className="bg-white py-16 lg:py-22 border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="max-w-2xl mb-12">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#C84E06] mb-2">
              Service Standards
            </p>
            <h2
              className="font-display text-3xl sm:text-5xl font-bold text-[#141619] uppercase tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              Straightforward Auto Care Built Around Trust
            </h2>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-neutral-200 border border-neutral-200 rounded-sm overflow-hidden">
            {TRUST_PILLARS.map((pillar, idx) => {
              const Icon = TRUST_ICONS[pillar.iconName];
              return (
                <motion.div
                  key={pillar.id}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.02, margin: '0px 0px 100px 0px' }}
                  transition={{
                    duration: 0.4,
                    delay: idx * 0.06,
                    ease: EASE_OUT_EXPO,
                  }}
                  className="group relative bg-white p-7 lg:p-8 flex flex-col justify-between transition-colors duration-200 hover:bg-[#F6F7F9]"
                >
                  <span
                    aria-hidden="true"
                    className="absolute top-0 left-0 right-0 h-[2px] bg-[#C84E06] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300"
                  />
                  <div>
                    <div className="w-11 h-11 rounded-sm bg-[#F6F7F9] border border-neutral-200 flex items-center justify-center text-[#C84E06] mb-6 group-hover:bg-[#C84E06] group-hover:text-white group-hover:border-[#C84E06] transition-colors duration-200">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <h3 className="font-sans text-lg font-bold text-[#141619] tracking-tight mb-2.5">
                      {pillar.title}
                    </h3>
                    <p className="text-sm text-neutral-600 leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. OUR SERVICES SECTION */}
      <section className="bg-[#F6F7F9] py-20 lg:py-24 border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#C84E06] mb-2">
                Our Capabilities
              </p>
              <h2
                className="font-display text-3xl sm:text-5xl font-bold text-[#141619] uppercase tracking-tight"
                style={{ textWrap: 'balance' }}
              >
                Complete Mechanical &amp; Diagnostic Services
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/services')}
              className="group inline-flex items-center gap-2 text-sm font-semibold text-[#141619] hover:text-[#C84E06] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>View Full Service Specifications</span>
              <ArrowRight
                className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </button>
          </ScrollReveal>

          {/* Featured Top 2 Services */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            {featuredServices.map((service, idx) => (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.02, margin: '0px 0px 100px 0px' }}
                transition={{
                  duration: 0.4,
                  delay: idx * 0.06,
                  ease: EASE_OUT_EXPO,
                }}
                whileHover={{ y: -4 }}
                className="group bg-white border border-neutral-200 rounded-sm overflow-hidden flex flex-col transition-shadow duration-200 hover:shadow-[0_14px_30px_rgba(20,22,25,0.07)]"
              >
                <div className="aspect-[16/10] w-full overflow-hidden bg-neutral-100">
                  <ResponsivePhoto
                    src={service.imageUrl}
                    alt={service.imageAlt}
                    className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500 ease-out"
                  />
                </div>
                <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-xs font-semibold text-[#C84E06] mb-1.5">
                      {service.categoryLabel}
                    </p>
                    <h3 className="font-sans text-2xl font-bold text-[#141619] tracking-tight mb-2.5">
                      {service.name}
                    </h3>
                    <p className="text-sm sm:text-base text-neutral-600 leading-relaxed mb-6">
                      {service.shortDescription}
                    </p>
                  </div>
                  <div className="flex items-center justify-between pt-4 border-t border-neutral-200">
                    <button
                      type="button"
                      onClick={() => onNavigate('/services')}
                      className="text-sm font-semibold text-[#141619] hover:text-[#C84E06] transition-colors cursor-pointer"
                    >
                      View Details
                    </button>
                    <button
                      type="button"
                      onClick={() => onNavigate('/contact', { service: service.name })}
                      className="group/cta inline-flex items-center gap-1.5 text-sm font-semibold text-[#C84E06] hover:text-[#A33D03] transition-colors cursor-pointer"
                    >
                      <span>Request Service</span>
                      <ArrowRight
                        className="w-4 h-4 transition-transform duration-150 group-hover/cta:translate-x-1"
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>

          {/* Remaining 9 Services Grid (3x3 balanced) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {additionalServices.map((service, idx) => (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.02, margin: '0px 0px 100px 0px' }}
                transition={{
                  duration: 0.38,
                  delay: (idx % 3) * 0.05,
                  ease: EASE_OUT_EXPO,
                }}
                whileHover={{ y: -4 }}
                className="group bg-white border border-neutral-200 rounded-sm overflow-hidden flex flex-col transition-shadow duration-200 hover:shadow-[0_12px_26px_rgba(20,22,25,0.06)]"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-neutral-100">
                  <ResponsivePhoto
                    src={service.imageUrl}
                    alt={service.imageAlt}
                    className="w-full h-full object-cover group-hover:scale-[1.05] transition-transform duration-500 ease-out"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-xs font-medium text-[#C84E06] mb-1 truncate">
                      {service.categoryLabel}
                    </p>
                    <h3 className="font-sans text-lg font-bold text-[#141619] tracking-tight mb-2">
                      {service.name}
                    </h3>
                    <p className="text-sm text-neutral-600 leading-relaxed mb-4">
                      {service.shortDescription}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onNavigate('/contact', { service: service.name })}
                    className="group/btn inline-flex items-center justify-between w-full text-sm font-semibold text-[#141619] hover:text-[#C84E06] transition-colors pt-3 border-t border-neutral-100 cursor-pointer"
                  >
                    <span>Book Service</span>
                    <ArrowRight
                      className="w-4 h-4 transition-transform duration-150 group-hover/btn:translate-x-1"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. WHY CHOOSE US SECTION — Bright White Architectural Split */}
      <section className="bg-white text-[#141619] py-20 lg:py-24 border-b border-neutral-200 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-stretch">
            {/* Left Editorial Visual Column with Parallax */}
            <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
              <ScrollReveal>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#C84E06] mb-2">
                  Why Drivers Choose MotorFoundry
                </p>
                <h2
                  className="font-display text-3xl sm:text-5xl font-bold uppercase tracking-tight text-[#141619] mb-4"
                  style={{ textWrap: 'balance' }}
                >
                  Clear Answers Without the Shop Runaround
                </h2>
                <p className="text-neutral-600 text-base leading-relaxed mb-5">
                  Whether you commute every morning or keep a weekend vehicle in peak
                  shape, you deserve accurate diagnostics and respectful communication at
                  every step.
                </p>
                <button
                  type="button"
                  onClick={() => onNavigate('/contact', { service: 'Engine Diagnostics' })}
                  className="group inline-flex items-center gap-2 text-sm font-semibold text-[#C84E06] hover:text-[#A33D03] transition-colors cursor-pointer"
                >
                  <span>Schedule an Inspection or Estimate</span>
                  <ArrowRight
                    className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </button>
              </ScrollReveal>

              <div className="grid grid-cols-2 gap-4 pt-2">
                <ParallaxFrame
                  offset={18}
                  className="aspect-[4/5] rounded-sm border border-neutral-200"
                >
                  <ResponsivePhoto
                    src="https://images.pexels.com/photos/162553/keys-workshop-mechanic-tools-162553.jpeg?auto=compress&cs=tinysrgb&w=1000"
                    alt="Precision mechanic wrench wall inside MotorFoundry Auto Care"
                  />
                </ParallaxFrame>
                <ParallaxFrame
                  offset={28}
                  className="aspect-[4/5] rounded-sm border border-neutral-200 mt-6"
                >
                  <ResponsivePhoto
                    src="https://images.pexels.com/photos/8478228/pexels-photo-8478228.jpeg?auto=compress&cs=tinysrgb&w=1000"
                    alt="Technician performing detailed under-hood electrical and engine inspection"
                  />
                </ParallaxFrame>
              </div>
            </div>

            {/* Right 5 Benefits List */}
            <div className="lg:col-span-7 divide-y divide-neutral-200 border-y border-neutral-200 flex flex-col justify-center">
              {WHY_CHOOSE_US.map((benefit, idx) => (
                <motion.div
                  key={benefit.index}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.02, margin: '0px 0px 100px 0px' }}
                  transition={{
                    duration: 0.38,
                    delay: idx * 0.05,
                    ease: EASE_OUT_EXPO,
                  }}
                  className="py-6 px-2 sm:px-4 sm:-mx-4 rounded-sm hover:bg-[#F6F7F9] transition-colors grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-start"
                >
                  <div className="sm:col-span-2 font-mono text-sm font-semibold text-[#C84E06] pt-1 tabular-nums">
                    {benefit.index}
                  </div>
                  <div className="sm:col-span-10 space-y-1.5">
                    <h3 className="font-sans text-lg sm:text-xl font-bold text-[#141619] tracking-tight">
                      {benefit.title}
                    </h3>
                    <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
                      {benefit.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. OUR WORKSHOP GALLERY */}
      <section className="bg-[#F6F7F9] py-20 lg:py-24 border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#C84E06] mb-2">
                Inside the Facility
              </p>
              <h2
                className="font-display text-3xl sm:text-5xl font-bold text-[#141619] uppercase tracking-tight"
                style={{ textWrap: 'balance' }}
              >
                Our Workshop &amp; Service Bays
              </h2>
            </div>
            <p className="text-sm sm:text-base text-neutral-600 max-w-md">
              Clean floors, organized tooling, and well-lit lift bays built for careful
              inspection and mechanical precision.
            </p>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            {WORKSHOP_GALLERY.map((item, idx) => {
              const spanClass =
                idx === 0
                  ? 'md:col-span-7 aspect-[16/10]'
                  : idx === 1
                    ? 'md:col-span-5 aspect-[16/10] md:aspect-auto md:h-full'
                    : 'md:col-span-4 aspect-[4/3]';

              return (
                <motion.figure
                  key={item.id}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.02, margin: '0px 0px 100px 0px' }}
                  transition={{
                    duration: 0.4,
                    delay: idx * 0.05,
                    ease: EASE_OUT_EXPO,
                  }}
                  className={`group relative overflow-hidden rounded-sm bg-neutral-200 border border-neutral-200 ${spanClass}`}
                >
                  <ResponsivePhoto
                    src={item.imageUrl}
                    alt={item.imageAlt}
                    className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500 ease-out"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/85 via-black/40 to-transparent"
                  />
                  <figcaption className="absolute bottom-0 left-0 right-0 p-5 text-white transition-transform duration-300 group-hover:-translate-y-0.5">
                    <h3 className="font-sans text-lg font-bold tracking-tight">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-neutral-200 mt-1">
                      {item.caption}
                    </p>
                  </figcaption>
                </motion.figure>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. HOW IT WORKS */}
      <section className="bg-white py-20 lg:py-24 border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#C84E06] mb-2">
                Service Process
              </p>
              <h2
                className="font-display text-3xl sm:text-5xl font-bold text-[#141619] uppercase tracking-tight"
                style={{ textWrap: 'balance' }}
              >
                How Your Visit Works
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/contact')}
              className="group inline-flex items-center gap-2 text-sm font-semibold text-[#C84E06] hover:text-[#A33D03] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Start Step 01: Request Slot</span>
              <ArrowRight
                className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </button>
          </ScrollReveal>

          {/* Animated Progress Line on Desktop */}
          <div className="relative">
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, ease: EASE_OUT_EXPO }}
              aria-hidden="true"
              className="hidden md:block absolute top-11 left-8 right-8 h-[2px] bg-[#C84E06]/30 origin-left"
            />

            <div className="relative grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
              {HOW_IT_WORKS.map((item, idx) => (
                <motion.div
                  key={item.step}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.02, margin: '0px 0px 100px 0px' }}
                  transition={{
                    duration: 0.4,
                    delay: idx * 0.08,
                    ease: EASE_OUT_EXPO,
                  }}
                  className="bg-[#F6F7F9] border border-neutral-200 rounded-sm p-7 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-5 pb-4 border-b border-neutral-200">
                      <span className="font-mono text-2xl font-semibold text-[#C84E06] tabular-nums">
                        {item.step}
                      </span>
                      <span
                        className="w-2.5 h-2.5 rounded-full bg-[#C84E06]"
                        aria-hidden="true"
                      />
                    </div>
                    <h3 className="font-sans text-xl font-bold text-[#141619] tracking-tight mb-2.5">
                      {item.title}
                    </h3>
                    <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. FAQ SECTION */}
      <section className="bg-[#F6F7F9] py-20 lg:py-24 border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <ScrollReveal className="lg:col-span-4 space-y-5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#C84E06] mb-2">
                  Common Questions
                </p>
                <h2
                  className="font-display text-3xl sm:text-4xl font-bold text-[#141619] uppercase tracking-tight"
                  style={{ textWrap: 'balance' }}
                >
                  Frequently Asked Questions
                </h2>
              </div>
              <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
                Have a specific warning light, noise, or scheduling question? Reach out
                directly and our service desk will walk you through your options.
              </p>
              <div className="pt-2 space-y-3">
                <a
                  href={BRAND.phoneHref}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#141619] hover:text-[#C84E06] transition-colors tabular-nums"
                >
                  <Phone className="w-4 h-4 text-[#C84E06]" aria-hidden="true" />
                  <span>Call {BRAND.phoneDisplay}</span>
                </a>
              </div>
            </ScrollReveal>

            <ScrollReveal
              delay={0.08}
              className="lg:col-span-8 bg-white border border-neutral-200 rounded-sm px-6 sm:px-8 py-2"
            >
              <FaqAccordion items={FAQS} />
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* 8. FINAL CONVERSION CTA — Clean Light Architectural Split */}
      <section className="bg-white text-[#141619] py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="bg-[#F6F7F9] border border-neutral-200 rounded-sm overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
              <div className="lg:col-span-7 p-8 sm:p-12 lg:p-14 flex flex-col justify-center space-y-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#C84E06]">
                  {BRAND.tagline}
                </p>
                <h2
                  className="font-display text-3xl sm:text-5xl font-bold uppercase tracking-tight text-[#141619]"
                  style={{ textWrap: 'balance' }}
                >
                  Ready for Straightforward Auto Repair?
                </h2>
                <p className="text-base text-neutral-600 leading-relaxed max-w-xl">
                  Request your preferred drop-off window in under two minutes. No payment
                  required upfront—every service begins with a clear written estimate.
                </p>
                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <motion.button
                    type="button"
                    whileHover={{ y: -1 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => onNavigate('/contact')}
                    className="group inline-flex items-center gap-2.5 px-7 py-3.5 text-base font-semibold text-white bg-[#C84E06] hover:bg-[#B24304] rounded-sm transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <span>Book Your Appointment</span>
                    <ArrowRight
                      className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </motion.button>
                  <a
                    href={BRAND.phoneHref}
                    className="inline-flex items-center gap-2 px-5 py-3.5 text-sm font-semibold text-[#141619] bg-white hover:border-[#C84E06] border border-neutral-300 rounded-sm transition-colors tabular-nums"
                  >
                    <Phone className="w-4 h-4 text-[#C84E06]" aria-hidden="true" />
                    <span>{BRAND.phoneDisplay}</span>
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5 aspect-[16/10] lg:aspect-auto min-h-[260px] bg-neutral-200 overflow-hidden group">
                <ResponsivePhoto
                  src="https://images.pexels.com/photos/34277923/pexels-photo-34277923/free-photo-of-close-up-of-car-disc-brake-system.jpeg?auto=compress&cs=tinysrgb&w=1200"
                  alt="Close-up view of ventilated disc brake rotor and suspension strut inside the workshop"
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500 ease-out"
                />
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
