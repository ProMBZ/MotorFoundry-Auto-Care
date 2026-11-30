import { Phone, Mail, MapPin, Instagram, Facebook, Linkedin } from 'lucide-react';
import { BRAND } from '../data/business';
import { SERVICES } from '../data/services';
import type { AppRoute } from './Navbar';

interface FooterProps {
  onNavigate: (route: AppRoute, options?: { service?: string }) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const featuredServices = SERVICES.slice(0, 6);

  return (
    <footer className="bg-[#F6F7F9] text-neutral-700 border-t border-neutral-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand Summary */}
          <div className="lg:col-span-4 space-y-4">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
              className="inline-flex items-center gap-2.5 text-[#141619] group"
            >
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:scale-105"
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
                {BRAND.name}
              </span>
            </a>
            <p className="text-sm font-semibold text-[#C84E06]">{BRAND.tagline}</p>
            <p className="text-sm text-neutral-600 leading-relaxed max-w-sm">
              Independent American automotive diagnostics, preventative maintenance, and
              mechanical repair focused on clear communication and dependable results.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a
                href="#social-instagram"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/contact');
                }}
                aria-label="MotorFoundry Auto Care Instagram (demonstration link)"
                className="w-10 h-10 flex items-center justify-center bg-white border border-neutral-200 rounded-sm text-neutral-600 hover:text-[#C84E06] hover:border-[#C84E06] hover:-translate-y-0.5 transition-all duration-150"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="#social-facebook"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/contact');
                }}
                aria-label="MotorFoundry Auto Care Facebook (demonstration link)"
                className="w-10 h-10 flex items-center justify-center bg-white border border-neutral-200 rounded-sm text-neutral-600 hover:text-[#C84E06] hover:border-[#C84E06] hover:-translate-y-0.5 transition-all duration-150"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="#social-linkedin"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/contact');
                }}
                aria-label="MotorFoundry Auto Care LinkedIn (demonstration link)"
                className="w-10 h-10 flex items-center justify-center bg-white border border-neutral-200 rounded-sm text-neutral-600 hover:text-[#C84E06] hover:border-[#C84E06] hover:-translate-y-0.5 transition-all duration-150"
              >
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-sans text-sm font-bold tracking-wide text-[#141619]">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href="/"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/');
                  }}
                  className="text-neutral-600 hover:text-[#C84E06] transition-colors"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="/services"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/services');
                  }}
                  className="text-neutral-600 hover:text-[#C84E06] transition-colors"
                >
                  All Services
                </a>
              </li>
              <li>
                <a
                  href="/about"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/about');
                  }}
                  className="text-neutral-600 hover:text-[#C84E06] transition-colors"
                >
                  About Us
                </a>
              </li>
              <li>
                <a
                  href="/contact"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/contact');
                  }}
                  className="text-neutral-600 hover:text-[#C84E06] transition-colors"
                >
                  Contact &amp; Booking
                </a>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-sans text-sm font-bold tracking-wide text-[#141619]">
              Core Services
            </h3>
            <ul className="space-y-2.5 text-sm">
              {featuredServices.map((service) => (
                <li key={service.id}>
                  <a
                    href={`/services#${service.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('/services');
                    }}
                    className="text-neutral-600 hover:text-[#C84E06] transition-colors"
                  >
                    {service.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div className="lg:col-span-4 space-y-4">
            <h3 className="font-sans text-sm font-bold tracking-wide text-[#141619]">
              Shop Information
            </h3>
            <div className="space-y-3 text-sm">
              <a
                href={BRAND.phoneHref}
                className="flex items-start gap-2.5 text-[#141619] font-medium hover:text-[#C84E06] transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#C84E06] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{BRAND.phoneDisplay}</span>
              </a>
              <a
                href={`mailto:${BRAND.email}`}
                className="flex items-start gap-2.5 text-[#141619] font-medium hover:text-[#C84E06] transition-colors break-words"
              >
                <Mail className="w-4 h-4 text-[#C84E06] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{BRAND.email}</span>
              </a>
              <div className="flex items-start gap-2.5 text-neutral-600">
                <MapPin className="w-4 h-4 text-[#C84E06] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-[#141619] font-medium">{BRAND.addressLine1}</p>
                  <p>{BRAND.addressLine2}</p>
                  <p className="text-xs text-neutral-500 mt-0.5">{BRAND.addressNote}</p>
                </div>
              </div>
              <div className="pt-2 border-t border-neutral-200 space-y-1 text-xs text-neutral-600 tabular-nums">
                {BRAND.hours.map((row) => (
                  <div key={row.day} className="flex justify-between gap-4">
                    <span>{row.day}</span>
                    <span className="font-semibold text-[#141619]">{row.hours}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-neutral-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-neutral-500">
          <p>
            © {new Date().getFullYear()} {BRAND.name}. Demonstration showcase website.
          </p>
          <p>Sample location and contact details shown for demonstration purposes.</p>
        </div>
      </div>
    </footer>
  );
}
