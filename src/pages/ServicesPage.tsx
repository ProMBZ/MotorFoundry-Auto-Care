import { useState } from 'react';
import { ArrowRight, CheckCircle2, Phone } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { BRAND } from '../data/business';
import {
  filterServicesByCategory,
  SERVICE_CATEGORIES,
  SERVICES,
  type ServiceCategory,
} from '../data/services';
import { ResponsivePhoto } from '../components/ResponsivePhoto';
import { EASE_OUT_EXPO } from '../components/MotionPrimitives';
import type { AppRoute } from '../components/Navbar';

interface ServicesPageProps {
  onNavigate: (route: AppRoute, options?: { service?: string }) => void;
}

export function ServicesPage({ onNavigate }: ServicesPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<ServiceCategory>('all');
  const filteredServices = filterServicesByCategory(SERVICES, selectedCategory);

  return (
    <div className="bg-[#F6F7F9] min-h-screen">
      {/* Clean White Page Header */}
      <section className="bg-white text-[#141619] py-14 lg:py-20 border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.42, ease: EASE_OUT_EXPO }}
              className="max-w-3xl space-y-4"
            >
              <p className="text-xs font-semibold uppercase tracking-wider text-[#C84E06]">
                Full Service Catalog
              </p>
              <h1
                className="font-display text-4xl sm:text-6xl font-bold uppercase tracking-tight text-[#141619] leading-[0.98]"
                style={{ textWrap: 'balance' }}
              >
                Automotive Repair &amp; Maintenance Services
              </h1>
              <p className="text-base sm:text-lg text-neutral-600 leading-relaxed">
                Every service starts with careful inspection, transparent diagnostics, and
                written approval before any repair begins. Select a specialty below to see
                common symptoms and request service.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.1, ease: EASE_OUT_EXPO }}
              className="shrink-0 flex flex-wrap items-center gap-3"
            >
              <button
                type="button"
                onClick={() => onNavigate('/contact')}
                className="group inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#C84E06] hover:bg-[#B24304] rounded-sm transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Request Any Service</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </button>
              <a
                href={BRAND.phoneHref}
                className="inline-flex items-center gap-2 px-4 py-3 text-sm font-semibold text-[#141619] bg-[#F6F7F9] hover:border-[#C84E06] border border-neutral-200 rounded-sm transition-colors tabular-nums whitespace-nowrap"
              >
                <Phone className="w-4 h-4 text-[#C84E06]" aria-hidden="true" />
                <span>{BRAND.phoneDisplay}</span>
              </a>
            </motion.div>
          </div>

          {/* Interactive Light Category Filter Controls */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.12, ease: EASE_OUT_EXPO }}
            role="tablist"
            aria-label="Filter automotive services by system"
            className="mt-10 inline-flex flex-wrap items-center gap-1.5 p-1.5 bg-[#F6F7F9] border border-neutral-200 rounded-sm"
          >
            {SERVICE_CATEGORIES.map((category) => {
              const isActive = selectedCategory === category.id;
              return (
                <button
                  key={category.id}
                  role="tab"
                  aria-selected={isActive}
                  type="button"
                  onClick={() => setSelectedCategory(category.id)}
                  className={`relative px-4 py-2 text-sm font-semibold rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C84E06] ${
                    isActive
                      ? 'text-white'
                      : 'text-neutral-600 hover:text-[#141619] hover:bg-white/70'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="serviceCategoryPill"
                      transition={{
                        type: 'spring',
                        stiffness: 420,
                        damping: 34,
                      }}
                      className="absolute inset-0 bg-[#C84E06] rounded-sm"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{category.label}</span>
                </button>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Services Directory List */}
      <section className="py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <AnimatePresence mode="popLayout">
            {filteredServices.map((service, idx) => (
              <motion.article
                key={service.id}
                id={service.id}
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{
                  duration: 0.32,
                  delay: Math.min(idx * 0.04, 0.2),
                  ease: EASE_OUT_EXPO,
                }}
                className="group bg-white border border-neutral-200 rounded-sm overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch transition-shadow duration-200 hover:shadow-[0_12px_28px_rgba(20,22,25,0.06)]"
              >
                {/* Photo Column */}
                <div className="lg:col-span-5 aspect-[16/10] lg:aspect-auto lg:min-h-[320px] bg-neutral-100 overflow-hidden">
                  <ResponsivePhoto
                    src={service.imageUrl}
                    alt={service.imageAlt}
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500 ease-out"
                  />
                </div>

                {/* Content Column */}
                <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between space-y-6">
                  <div className="space-y-4">
                    <p className="text-xs font-semibold text-[#C84E06]">
                      {service.categoryLabel}
                    </p>

                    <h2 className="font-sans text-2xl sm:text-3xl font-bold text-[#141619] tracking-tight">
                      {service.name}
                    </h2>

                    <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
                      {service.detailedDescription}
                    </p>

                    <div className="pt-2">
                      <h3 className="text-xs font-semibold uppercase tracking-wider text-neutral-500 mb-3">
                        Common Customer Concerns
                      </h3>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {service.concerns.map((concern) => (
                          <li
                            key={concern}
                            className="flex items-start gap-2 text-sm text-neutral-700"
                          >
                            <CheckCircle2
                              className="w-4 h-4 text-[#C84E06] shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                            <span>{concern}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="pt-5 border-t border-neutral-200 flex flex-wrap items-center justify-between gap-4">
                    <span className="text-xs text-neutral-500">
                      Written estimate provided after inspection
                    </span>
                    <motion.button
                      type="button"
                      whileHover={{ y: -1 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => onNavigate('/contact', { service: service.name })}
                      className="group/btn inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#C84E06] hover:bg-[#B24304] rounded-sm transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <span>Request {service.name}</span>
                      <ArrowRight
                        className="w-4 h-4 transition-transform duration-150 group-hover/btn:translate-x-1"
                        aria-hidden="true"
                      />
                    </motion.button>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>
      </section>
    </div>
  );
}
