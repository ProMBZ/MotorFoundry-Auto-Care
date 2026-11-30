import { useEffect, useState } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Clock,
  Info,
  Mail,
  MapPin,
  Phone,
  RotateCcw,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { BRAND } from '../data/business';
import { SERVICES } from '../data/services';
import { EASE_OUT_EXPO, ScrollReveal } from '../components/MotionPrimitives';
import {
  formatUSPhone,
  validateAppointmentForm,
  type AppointmentFormErrors,
  type AppointmentFormValues,
} from '../utils/appointmentValidation';

interface ContactPageProps {
  preselectedService?: string;
}

const INITIAL_FORM: AppointmentFormValues = {
  fullName: '',
  email: '',
  phone: '',
  vehicle: '',
  service: '',
  message: '',
};

export function ContactPage({ preselectedService }: ContactPageProps) {
  const [values, setValues] = useState<AppointmentFormValues>(() => ({
    ...INITIAL_FORM,
    service: preselectedService || '',
  }));
  const [errors, setErrors] = useState<AppointmentFormErrors>({});
  const [submittedRecord, setSubmittedRecord] = useState<AppointmentFormValues | null>(
    null,
  );

  useEffect(() => {
    if (preselectedService) {
      setValues((prev) => ({ ...prev, service: preselectedService }));
      setErrors((prev) => ({ ...prev, service: undefined }));
    }
  }, [preselectedService]);

  const handleFieldChange = (field: keyof AppointmentFormValues, rawValue: string) => {
    const nextValue = field === 'phone' ? formatUSPhone(rawValue) : rawValue;
    setValues((prev) => ({ ...prev, [field]: nextValue }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const result = validateAppointmentForm(values);
    if (!result.isValid) {
      setErrors(result.errors);
      return;
    }
    setErrors({});
    setSubmittedRecord({ ...values });
    window.scrollTo({ top: 140, behavior: 'smooth' });
  };

  const handleReset = () => {
    setSubmittedRecord(null);
    setValues({ ...INITIAL_FORM });
    setErrors({});
  };

  return (
    <div className="bg-[#F6F7F9] min-h-screen">
      {/* Crisp White Header */}
      <section className="bg-white text-[#141619] py-14 lg:py-20 border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.42, ease: EASE_OUT_EXPO }}
            className="max-w-3xl space-y-4"
          >
            <p className="text-xs font-semibold uppercase tracking-wider text-[#C84E06]">
              Appointments &amp; Inquiries
            </p>
            <h1
              className="font-display text-4xl sm:text-6xl font-bold uppercase tracking-tight text-[#141619] leading-[0.98]"
              style={{ textWrap: 'balance' }}
            >
              Request an Appointment
            </h1>
            <p className="text-base sm:text-lg text-neutral-600 leading-relaxed">
              Share your vehicle details and what you are experiencing. We review every
              request to prepare the right bay, inspection equipment, and drop-off window.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Form Column */}
            <ScrollReveal className="lg:col-span-7 bg-white border border-neutral-200 rounded-sm p-6 sm:p-8 lg:p-10">
              <AnimatePresence mode="wait">
                {submittedRecord ? (
                  <motion.div
                    key="confirmation-preview"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
                    className="space-y-6"
                    role="status"
                    aria-live="polite"
                  >
                    <div className="flex items-start gap-3 pb-5 border-b border-neutral-200">
                      <CheckCircle2
                        className="w-7 h-7 text-emerald-700 shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <div>
                        <h2 className="font-sans text-2xl sm:text-3xl font-bold text-[#141619] tracking-tight">
                          Request Preview Ready
                        </h2>
                        <p className="text-sm text-neutral-600 mt-1">
                          Thank you, {submittedRecord.fullName}. Your appointment request
                          summary has been validated locally.
                        </p>
                      </div>
                    </div>

                    <div className="bg-[#F6F7F9] border border-neutral-200 rounded-sm p-4 flex items-start gap-3">
                      <Info
                        className="w-5 h-5 text-[#C84E06] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <p className="text-sm text-neutral-700 leading-relaxed">
                        <strong className="font-semibold text-[#141619]">
                          Demonstration Notice:
                        </strong>{' '}
                        This showcase website is running in frontend demonstration mode with
                        no live shop backend connected, so this request has not been sent
                        to a real repair business.
                      </p>
                    </div>

                    <dl className="divide-y divide-neutral-200 border-y border-neutral-200 text-sm">
                      <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-1">
                        <dt className="font-medium text-neutral-500">Full Name</dt>
                        <dd className="sm:col-span-2 text-[#141619] font-medium">
                          {submittedRecord.fullName}
                        </dd>
                      </div>
                      <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-1">
                        <dt className="font-medium text-neutral-500">Email Address</dt>
                        <dd className="sm:col-span-2 text-[#141619]">
                          {submittedRecord.email}
                        </dd>
                      </div>
                      <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-1">
                        <dt className="font-medium text-neutral-500">Phone Number</dt>
                        <dd className="sm:col-span-2 text-[#141619] tabular-nums">
                          {submittedRecord.phone}
                        </dd>
                      </div>
                      <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-1">
                        <dt className="font-medium text-neutral-500">Vehicle</dt>
                        <dd className="sm:col-span-2 text-[#141619] font-medium">
                          {submittedRecord.vehicle}
                        </dd>
                      </div>
                      <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-1">
                        <dt className="font-medium text-neutral-500">Requested Service</dt>
                        <dd className="sm:col-span-2 text-[#C84E06] font-semibold">
                          {submittedRecord.service}
                        </dd>
                      </div>
                      <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-1">
                        <dt className="font-medium text-neutral-500">Notes</dt>
                        <dd className="sm:col-span-2 text-neutral-700 leading-relaxed">
                          {submittedRecord.message}
                        </dd>
                      </div>
                    </dl>

                    <motion.button
                      type="button"
                      whileHover={{ y: -1 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={handleReset}
                      className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#141619] hover:bg-[#C84E06] rounded-sm transition-colors cursor-pointer"
                    >
                      <RotateCcw className="w-4 h-4" aria-hidden="true" />
                      <span>Submit Another Request</span>
                    </motion.button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="appointment-form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.22 }}
                    onSubmit={handleSubmit}
                    noValidate
                    className="space-y-6"
                  >
                    <div>
                      <h2 className="font-sans text-2xl sm:text-3xl font-bold text-[#141619] tracking-tight">
                        Vehicle &amp; Contact Details
                      </h2>
                      <p className="text-sm text-neutral-600 mt-1">
                        No upfront payment required. We prepare your inspection plan and
                        confirm a drop-off time.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      {/* Full Name */}
                      <div>
                        <label
                          htmlFor="fullName"
                          className="block text-sm font-semibold text-[#141619] mb-1.5"
                        >
                          Full Name
                        </label>
                        <input
                          id="fullName"
                          name="fullName"
                          type="text"
                          autoComplete="name"
                          placeholder="Alex Morgan"
                          value={values.fullName}
                          onChange={(e) => handleFieldChange('fullName', e.target.value)}
                          aria-invalid={Boolean(errors.fullName)}
                          aria-describedby={errors.fullName ? 'fullName-error' : undefined}
                          className={`w-full px-3.5 py-2.5 text-sm bg-white border rounded-sm text-[#141619] placeholder:text-neutral-400 transition-colors focus:outline-none focus:ring-2 ${
                            errors.fullName
                              ? 'border-red-600 focus:ring-red-600'
                              : 'border-neutral-300 focus:ring-[#C84E06] focus:border-[#C84E06]'
                          }`}
                        />
                        <AnimatePresence>
                          {errors.fullName && (
                            <motion.p
                              id="fullName-error"
                              initial={{ opacity: 0, y: -4 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -4 }}
                              transition={{ duration: 0.16 }}
                              className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700"
                            >
                              <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                              <span>{errors.fullName}</span>
                            </motion.p>
                          )}
                        </AnimatePresence>
                      </div>

                      {/* Email Address */}
                      <div>
                        <label
                          htmlFor="email"
                          className="block text-sm font-semibold text-[#141619] mb-1.5"
                        >
                          Email Address
                        </label>
                        <input
                          id="email"
                          name="email"
                          type="email"
                          autoComplete="email"
                          placeholder="alex.morgan@example.com"
                          value={values.email}
                          onChange={(e) => handleFieldChange('email', e.target.value)}
                          aria-invalid={Boolean(errors.email)}
                          aria-describedby={errors.email ? 'email-error' : undefined}
                          className={`w-full px-3.5 py-2.5 text-sm bg-white border rounded-sm text-[#141619] placeholder:text-neutral-400 transition-colors focus:outline-none focus:ring-2 ${
                            errors.email
                              ? 'border-red-600 focus:ring-red-600'
                              : 'border-neutral-300 focus:ring-[#C84E06] focus:border-[#C84E06]'
                          }`}
                        />
                        <AnimatePresence>
                          {errors.email && (
                            <motion.p
                              id="email-error"
                              initial={{ opacity: 0, y: -4 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -4 }}
                              transition={{ duration: 0.16 }}
                              className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700"
                            >
                              <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                              <span>{errors.email}</span>
                            </motion.p>
                          )}
                        </AnimatePresence>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      {/* Phone Number */}
                      <div>
                        <label
                          htmlFor="phone"
                          className="block text-sm font-semibold text-[#141619] mb-1.5"
                        >
                          Phone Number
                        </label>
                        <input
                          id="phone"
                          name="phone"
                          type="tel"
                          autoComplete="tel"
                          placeholder="(614) 555-0199"
                          value={values.phone}
                          onChange={(e) => handleFieldChange('phone', e.target.value)}
                          aria-invalid={Boolean(errors.phone)}
                          aria-describedby={errors.phone ? 'phone-error' : undefined}
                          className={`w-full px-3.5 py-2.5 text-sm bg-white border rounded-sm text-[#141619] placeholder:text-neutral-400 tabular-nums transition-colors focus:outline-none focus:ring-2 ${
                            errors.phone
                              ? 'border-red-600 focus:ring-red-600'
                              : 'border-neutral-300 focus:ring-[#C84E06] focus:border-[#C84E06]'
                          }`}
                        />
                        <AnimatePresence>
                          {errors.phone && (
                            <motion.p
                              id="phone-error"
                              initial={{ opacity: 0, y: -4 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -4 }}
                              transition={{ duration: 0.16 }}
                              className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700"
                            >
                              <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                              <span>{errors.phone}</span>
                            </motion.p>
                          )}
                        </AnimatePresence>
                      </div>

                      {/* Vehicle Make and Model */}
                      <div>
                        <label
                          htmlFor="vehicle"
                          className="block text-sm font-semibold text-[#141619] mb-1.5"
                        >
                          Vehicle Make &amp; Model
                        </label>
                        <input
                          id="vehicle"
                          name="vehicle"
                          type="text"
                          placeholder="2020 Subaru Outback"
                          value={values.vehicle}
                          onChange={(e) => handleFieldChange('vehicle', e.target.value)}
                          aria-invalid={Boolean(errors.vehicle)}
                          aria-describedby={errors.vehicle ? 'vehicle-error' : undefined}
                          className={`w-full px-3.5 py-2.5 text-sm bg-white border rounded-sm text-[#141619] placeholder:text-neutral-400 transition-colors focus:outline-none focus:ring-2 ${
                            errors.vehicle
                              ? 'border-red-600 focus:ring-red-600'
                              : 'border-neutral-300 focus:ring-[#C84E06] focus:border-[#C84E06]'
                          }`}
                        />
                        <AnimatePresence>
                          {errors.vehicle && (
                            <motion.p
                              id="vehicle-error"
                              initial={{ opacity: 0, y: -4 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -4 }}
                              transition={{ duration: 0.16 }}
                              className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700"
                            >
                              <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                              <span>{errors.vehicle}</span>
                            </motion.p>
                          )}
                        </AnimatePresence>
                      </div>
                    </div>

                    {/* Requested Service */}
                    <div>
                      <label
                        htmlFor="service"
                        className="block text-sm font-semibold text-[#141619] mb-1.5"
                      >
                        Requested Service
                      </label>
                      <select
                        id="service"
                        name="service"
                        value={values.service}
                        onChange={(e) => handleFieldChange('service', e.target.value)}
                        aria-invalid={Boolean(errors.service)}
                        aria-describedby={errors.service ? 'service-error' : undefined}
                        className={`w-full px-3.5 py-2.5 text-sm bg-white border rounded-sm text-[#141619] transition-colors focus:outline-none focus:ring-2 ${
                          errors.service
                            ? 'border-red-600 focus:ring-red-600'
                            : 'border-neutral-300 focus:ring-[#C84E06] focus:border-[#C84E06]'
                        }`}
                      >
                        <option value="">Select a service...</option>
                        {SERVICES.map((svc) => (
                          <option key={svc.id} value={svc.name}>
                            {svc.name}
                          </option>
                        ))}
                        <option value="Multiple Services / Not Sure Yet">
                          Multiple Services / Not Sure Yet
                        </option>
                      </select>
                      <AnimatePresence>
                        {errors.service && (
                          <motion.p
                            id="service-error"
                            initial={{ opacity: 0, y: -4 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -4 }}
                            transition={{ duration: 0.16 }}
                            className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700"
                          >
                            <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            <span>{errors.service}</span>
                          </motion.p>
                        )}
                      </AnimatePresence>
                    </div>

                    {/* Message */}
                    <div>
                      <label
                        htmlFor="message"
                        className="block text-sm font-semibold text-[#141619] mb-1.5"
                      >
                        Symptoms, Preferred Days, or Notes
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        rows={4}
                        placeholder="Describe any warning lights, noises, or your preferred drop-off day..."
                        value={values.message}
                        onChange={(e) => handleFieldChange('message', e.target.value)}
                        aria-invalid={Boolean(errors.message)}
                        aria-describedby={errors.message ? 'message-error' : undefined}
                        className={`w-full px-3.5 py-2.5 text-sm bg-white border rounded-sm text-[#141619] placeholder:text-neutral-400 transition-colors focus:outline-none focus:ring-2 ${
                          errors.message
                            ? 'border-red-600 focus:ring-red-600'
                            : 'border-neutral-300 focus:ring-[#C84E06] focus:border-[#C84E06]'
                        }`}
                      />
                      <AnimatePresence>
                        {errors.message && (
                          <motion.p
                            id="message-error"
                            initial={{ opacity: 0, y: -4 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -4 }}
                            transition={{ duration: 0.16 }}
                            className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700"
                          >
                            <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            <span>{errors.message}</span>
                          </motion.p>
                        )}
                      </AnimatePresence>
                    </div>

                    <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <p className="text-xs text-neutral-500">
                        Frontend demonstration form — validates locally without sending
                        data to an external shop.
                      </p>
                      <motion.button
                        type="submit"
                        whileHover={{ y: -1 }}
                        whileTap={{ scale: 0.98 }}
                        className="px-7 py-3.5 text-sm sm:text-base font-semibold text-white bg-[#C84E06] hover:bg-[#B24304] rounded-sm transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141619] focus-visible:ring-offset-2"
                      >
                        Submit Request
                      </motion.button>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </ScrollReveal>

            {/* Light Shop Details Sidebar */}
            <ScrollReveal delay={0.1} className="lg:col-span-5 space-y-6">
              {/* Direct Phone & Email */}
              <div className="bg-white text-[#141619] border border-neutral-200 rounded-sm p-7 space-y-6">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#C84E06] mb-1.5">
                    Direct Service Desk
                  </p>
                  <h2 className="font-sans text-2xl font-bold tracking-tight">
                    Speak With Our Shop
                  </h2>
                </div>

                <div className="space-y-3.5">
                  <a
                    href={BRAND.phoneHref}
                    className="flex items-start gap-3.5 p-4 bg-[#F6F7F9] border border-neutral-200 rounded-sm hover:border-[#C84E06] hover:-translate-y-0.5 transition-all duration-150 group"
                  >
                    <Phone
                      className="w-5 h-5 text-[#C84E06] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <span className="block text-xs text-neutral-500">
                        Click to Call (Demo Number)
                      </span>
                      <span className="block text-lg font-bold text-[#141619] group-hover:text-[#C84E06] transition-colors tabular-nums">
                        {BRAND.phoneDisplay}
                      </span>
                    </div>
                  </a>

                  <a
                    href={`mailto:${BRAND.email}`}
                    className="flex items-start gap-3.5 p-4 bg-[#F6F7F9] border border-neutral-200 rounded-sm hover:border-[#C84E06] hover:-translate-y-0.5 transition-all duration-150 group"
                  >
                    <Mail
                      className="w-5 h-5 text-[#C84E06] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div className="min-w-0">
                      <span className="block text-xs text-neutral-500">
                        Business Email (Demo)
                      </span>
                      <span className="block text-sm sm:text-base font-semibold text-[#141619] group-hover:text-[#C84E06] transition-colors break-all">
                        {BRAND.email}
                      </span>
                    </div>
                  </a>
                </div>

                <ul className="pt-4 border-t border-neutral-200 space-y-2 text-xs sm:text-sm text-neutral-600">
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-[#C84E06] shrink-0" aria-hidden="true" />
                    <span>Written estimate provided prior to any repair</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-[#C84E06] shrink-0" aria-hidden="true" />
                    <span>Priority ranking between safety items and future upkeep</span>
                  </li>
                </ul>
              </div>

              {/* Sample Location & Operating Hours */}
              <div className="bg-white border border-neutral-200 rounded-sm p-7 space-y-6">
                <div className="flex items-start gap-3.5">
                  <MapPin
                    className="w-5 h-5 text-[#C84E06] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="font-sans text-lg font-bold text-[#141619] tracking-tight">
                      Shop Location
                    </h3>
                    <p className="text-xs font-mono uppercase tracking-wider text-[#C84E06] mt-0.5">
                      {BRAND.addressNote}
                    </p>
                    <p className="text-sm text-neutral-700 mt-2">{BRAND.addressLine1}</p>
                    <p className="text-sm text-neutral-700">{BRAND.addressLine2}</p>
                  </div>
                </div>

                <div className="pt-5 border-t border-neutral-200 flex items-start gap-3.5">
                  <Clock
                    className="w-5 h-5 text-[#C84E06] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div className="w-full">
                    <h3 className="font-sans text-lg font-bold text-[#141619] tracking-tight mb-3">
                      Operating Hours
                    </h3>
                    <dl className="space-y-2 text-sm tabular-nums">
                      {BRAND.hours.map((row) => (
                        <div
                          key={row.day}
                          className="flex items-center justify-between gap-4 border-b border-neutral-100 pb-2 last:border-b-0 last:pb-0"
                        >
                          <dt className="text-neutral-600">{row.day}</dt>
                          <dd className="font-semibold text-[#141619]">{row.hours}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </div>
  );
}
