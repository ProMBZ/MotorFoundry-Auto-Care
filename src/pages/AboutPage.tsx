import { ArrowRight, Phone } from 'lucide-react';
import { motion } from 'motion/react';
import { ABOUT_VALUES, BRAND } from '../data/business';
import { ResponsivePhoto } from '../components/ResponsivePhoto';
import {
  EASE_OUT_EXPO,
  ParallaxFrame,
  ScrollReveal,
} from '../components/MotionPrimitives';
import type { AppRoute } from '../components/Navbar';

interface AboutPageProps {
  onNavigate: (route: AppRoute, options?: { service?: string }) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div className="bg-white">
      {/* Crisp White Header */}
      <section className="bg-white text-[#141619] py-16 lg:py-22 border-b border-neutral-200 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
              className="lg:col-span-6 space-y-5"
            >
              <p className="text-xs font-semibold uppercase tracking-wider text-[#C84E06]">
                About {BRAND.name}
              </p>
              <h1
                className="font-display text-4xl sm:text-6xl font-bold uppercase tracking-tight text-[#141619] leading-[0.98]"
                style={{ textWrap: 'balance' }}
              >
                {BRAND.tagline}
              </h1>
              <p className="text-base sm:text-lg text-neutral-700 leading-relaxed">
                {BRAND.name} was shaped around a straightforward idea: taking your car
                in for service should never leave you guessing what was checked, why a
                part failed, or what your options are.
              </p>
              <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
                We combine organized workshop bays, systematic diagnostic testing, and
                plain-English communication so everyday drivers can make confident
                decisions about their vehicles.
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('/contact')}
                  className="group inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#C84E06] hover:bg-[#B24304] rounded-sm transition-colors cursor-pointer"
                >
                  <span>Book an Appointment</span>
                  <ArrowRight
                    className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </button>
                <a
                  href={BRAND.phoneHref}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#141619] hover:text-[#C84E06] transition-colors tabular-nums"
                >
                  <Phone className="w-4 h-4 text-[#C84E06]" aria-hidden="true" />
                  <span>{BRAND.phoneDisplay}</span>
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.1, ease: EASE_OUT_EXPO }}
              className="lg:col-span-6"
            >
              <div className="aspect-[16/10] rounded-sm overflow-hidden border border-neutral-200 bg-neutral-100 shadow-sm">
                <ResponsivePhoto
                  src="https://images.pexels.com/photos/33814734/pexels-photo-33814734/free-photo-of-car-repair-and-maintenance-workshop-interior.jpeg?auto=compress&cs=tinysrgb&w=1400"
                  alt="MotorFoundry Auto Care clean multi-bay workshop interior"
                  loading="eager"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Our Approach to Automotive Care */}
      <section className="bg-[#F6F7F9] py-20 lg:py-24 border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 grid grid-cols-2 gap-4">
              <ParallaxFrame
                offset={16}
                className="aspect-[4/5] rounded-sm bg-neutral-200 border border-neutral-200"
              >
                <ResponsivePhoto
                  src="https://images.pexels.com/photos/3807277/pexels-photo-3807277.jpeg?auto=compress&cs=tinysrgb&w=1000"
                  alt="Technician inspecting engine bay components with inspection light"
                />
              </ParallaxFrame>
              <ParallaxFrame
                offset={26}
                className="aspect-[4/5] rounded-sm bg-neutral-200 border border-neutral-200 mt-6"
              >
                <ResponsivePhoto
                  src="https://images.pexels.com/photos/34337558/pexels-photo-34337558/free-photo-of-rustic-car-workshop-with-tools-and-machinery.jpeg?auto=compress&cs=tinysrgb&w=1000"
                  alt="Two-post hydraulic lift bay and organized mechanic tool stations"
                />
              </ParallaxFrame>
            </div>

            <ScrollReveal className="lg:col-span-6 space-y-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#C84E06] mb-2">
                  Our Approach
                </p>
                <h2
                  className="font-display text-3xl sm:text-5xl font-bold text-[#141619] uppercase tracking-tight"
                  style={{ textWrap: 'balance' }}
                >
                  Diagnostics First. Honest Priorities Always.
                </h2>
              </div>

              <div className="space-y-4 text-sm sm:text-base text-neutral-600 leading-relaxed">
                <p>
                  Modern vehicles integrate mechanical hardware with sensitive sensors,
                  module networks, and tight fluid tolerances. Replacing components by
                  guesswork wastes time and money.
                </p>
                <p>
                  At {BRAND.name}, every repair begins with verification—measuring brake
                  pad wear in millimeters, load-testing batteries under real demand, and
                  confirming fault codes with physical inspection before recommending any
                  replacement.
                </p>
                <p>
                  When multiple items show wear, we distinguish between urgent safety
                  repairs and routine maintenance that can wait until a future visit—so
                  you stay in control of your maintenance plan.
                </p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Values & Customer Commitment — Architectural Hairline Grid */}
      <section className="py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="max-w-2xl mb-12">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#C84E06] mb-2">
              Values &amp; Commitment
            </p>
            <h2
              className="font-display text-3xl sm:text-5xl font-bold text-[#141619] uppercase tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              How We Care for Every Vehicle
            </h2>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-neutral-200 border border-neutral-200 rounded-sm overflow-hidden">
            {ABOUT_VALUES.map((value, idx) => (
              <motion.div
                key={value.index}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.02, margin: '0px 0px 100px 0px' }}
                transition={{
                  duration: 0.4,
                  delay: idx * 0.06,
                  ease: EASE_OUT_EXPO,
                }}
                className="group relative bg-[#F6F7F9] hover:bg-white p-7 sm:p-9 transition-colors duration-200"
              >
                <span
                  aria-hidden="true"
                  className="absolute top-0 left-0 right-0 h-[2px] bg-[#C84E06] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300"
                />
                <div className="font-mono text-sm font-semibold text-[#C84E06] mb-3 tabular-nums">
                  {value.index}
                </div>
                <h3 className="font-sans text-xl font-bold text-[#141619] tracking-tight mb-2">
                  {value.title}
                </h3>
                <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>

          <ScrollReveal
            delay={0.1}
            className="mt-12 pt-10 border-t border-neutral-200 flex flex-col sm:flex-row sm:items-center justify-between gap-6"
          >
            <p className="text-base text-neutral-700 font-medium">
              Need an inspection, second opinion, or routine service?
            </p>
            <motion.button
              type="button"
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onNavigate('/contact')}
              className="group inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#C84E06] hover:bg-[#B24304] rounded-sm transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>Schedule a Visit</span>
              <ArrowRight
                className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </motion.button>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
