import { useState } from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  Mail,
  MapPin,
  Phone,
  Clock,
  MessageCircle,
} from 'lucide-react';
import { CONTACT_CONTENT } from '../data/siteContent';
import Reveal from './Reveal';

const INITIAL_FORM = {
  name: '',
  company: '',
  email: '',
  phone: '',
  projectType: '',
  message: '',
};

/**
 * Contact & Project Enquiry Form with accessible validation, WhatsApp support, and confirmation state.
 */
export default function Contact({ prefilledType = '' }) {
  const [form, setForm] = useState(() =>
    prefilledType
      ? {
          ...INITIAL_FORM,
          projectType: 'Careers / Internship Application',
          message: `Applying / enquiring regarding: ${prefilledType}.`,
        }
      : INITIAL_FORM
  );
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = 'Please enter your full name.';
    if (!form.company.trim()) next.company = 'Please enter your company or organisation.';
    if (!form.email.trim()) {
      next.email = 'Please enter a work email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.phone.trim()) {
      next.phone = 'Please enter a contact phone number.';
    } else if (form.phone.replace(/\D/g, '').length < 7) {
      next.phone = 'Please enter a valid phone number.';
    }
    if (!form.projectType) next.projectType = 'Please select a project type.';
    if (!form.message.trim() || form.message.trim().length < 12) {
      next.message = 'Please share a brief note on your project scale or timeline.';
    }
    return next;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  const handleReset = () => {
    setForm(INITIAL_FORM);
    setErrors({});
    setSubmitted(false);
  };

  const { studioDetails } = CONTACT_CONTENT;

  const inputBaseClass =
    'w-full min-h-[40px] px-3 py-2 bg-white border rounded-[2px] text-sm sm:text-base text-[#0E0F11] placeholder:text-[#5E5A52]/70 focus:outline-none focus:border-[#0E0F11] transition-colors';

  return (
    <section id="contact" className="section-light py-9 sm:py-12">
      <div className="container-editorial">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
          {/* Left Column: Studio Address, Phone, Email, WhatsApp */}
          <Reveal className="lg:col-span-5 flex flex-col justify-between gap-5">
            <div>
              <div className="flex items-center gap-2.5 mb-2">
                <span className="inline-block w-8 h-[1px] bg-[#B8935A]" aria-hidden="true" />
                <p className="text-xs sm:text-sm uppercase tracking-[0.22em] text-[#4B4842] font-medium">
                  {CONTACT_CONTENT.eyebrow}
                </p>
              </div>
              <h2 className="type-h2 text-[#0E0F11] mb-2.5">{CONTACT_CONTENT.title}</h2>
              <p className="type-lead text-[#4B4842]">{CONTACT_CONTENT.description}</p>
            </div>

            <div className="space-y-2.5 pt-4 border-t border-[var(--border-light)]">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#8C6B38] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-xs uppercase tracking-[0.16em] text-[#5E5A52] mb-0.5">
                    Address
                  </p>
                  <p className="text-sm sm:text-base text-[#0E0F11]">
                    {studioDetails.addressLine1}
                    <br />
                    {studioDetails.addressLine2}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-[#8C6B38] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-xs uppercase tracking-[0.16em] text-[#5E5A52] mb-0.5">
                    Email
                  </p>
                  <a
                    href={studioDetails.emailHref}
                    className="inline-flex items-center min-h-[32px] text-sm sm:text-base text-[#0E0F11] hover:text-[#7A5B2B] underline underline-offset-4"
                  >
                    {studioDetails.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-[#8C6B38] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-xs uppercase tracking-[0.16em] text-[#5E5A52] mb-0.5">
                    Phone
                  </p>
                  <a
                    href={studioDetails.phoneHref}
                    className="inline-flex items-center min-h-[32px] text-sm sm:text-base text-[#0E0F11] hover:text-[#7A5B2B]"
                  >
                    {studioDetails.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MessageCircle
                  className="w-5 h-5 text-[#8C6B38] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs uppercase tracking-[0.16em] text-[#5E5A52] mb-0.5">
                    WhatsApp
                  </p>
                  <a
                    href={studioDetails.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center min-h-[32px] text-sm sm:text-base text-[#0E0F11] hover:text-[#7A5B2B]"
                  >
                    {studioDetails.whatsapp}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-[#8C6B38] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-xs uppercase tracking-[0.16em] text-[#5E5A52] mb-0.5">
                    Studio Hours
                  </p>
                  <p className="text-sm sm:text-base text-[#0E0F11]">{studioDetails.hours}</p>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right Column: Project Enquiry Form */}
          <Reveal delay={100} className="lg:col-span-7">
            <div className="bg-[#EBE6DC]/55 border border-[var(--border-light)] rounded-[2px] p-4 sm:p-5">
              {submitted ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="py-5 text-center max-w-md mx-auto space-y-2.5"
                >
                  <CheckCircle2
                    className="w-12 h-12 text-[#8C6B38] mx-auto"
                    aria-hidden="true"
                  />
                  <h3 className="font-display text-2xl sm:text-3xl text-[#0E0F11]">
                    Enquiry Received
                  </h3>
                  <p className="text-sm sm:text-base text-[#4B4842] leading-relaxed">
                    Thank you, <span className="font-medium text-[#0E0F11]">{form.name}</span>.
                    The MODELS INDIA team has received your brief for{' '}
                    <span className="font-medium text-[#0E0F11]">{form.projectType}</span> and will
                    respond to <span className="font-medium text-[#0E0F11]">{form.email}</span>{' '}
                    within one business day.
                  </p>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center justify-center min-h-[44px] px-6 bg-[#0E0F11] hover:bg-[#23252A] text-[#F5F2EC] text-sm font-medium tracking-wide rounded-[2px] transition-colors cursor-pointer"
                  >
                    Submit Another Enquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-2.5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs uppercase tracking-[0.16em] text-[#0E0F11] font-medium mb-1"
                      >
                        Full Name *
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Your full name"
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'err-name' : undefined}
                        className={`${inputBaseClass} ${
                          errors.name ? 'border-[#9E2A2B]' : 'border-[var(--border-light)]'
                        }`}
                      />
                      {errors.name && (
                        <p id="err-name" className="mt-1 text-xs text-[#9E2A2B]">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-company"
                        className="block text-xs uppercase tracking-[0.16em] text-[#0E0F11] font-medium mb-1"
                      >
                        Company / Authority *
                      </label>
                      <input
                        id="contact-company"
                        name="company"
                        type="text"
                        autoComplete="organization"
                        value={form.company}
                        onChange={handleChange}
                        placeholder="Organisation name"
                        aria-invalid={Boolean(errors.company)}
                        aria-describedby={errors.company ? 'err-company' : undefined}
                        className={`${inputBaseClass} ${
                          errors.company ? 'border-[#9E2A2B]' : 'border-[var(--border-light)]'
                        }`}
                      />
                      {errors.company && (
                        <p id="err-company" className="mt-1 text-xs text-[#9E2A2B]">
                          {errors.company}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs uppercase tracking-[0.16em] text-[#0E0F11] font-medium mb-1"
                      >
                        Work Email *
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="name@company.com"
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'err-email' : undefined}
                        className={`${inputBaseClass} ${
                          errors.email ? 'border-[#9E2A2B]' : 'border-[var(--border-light)]'
                        }`}
                      />
                      {errors.email && (
                        <p id="err-email" className="mt-1 text-xs text-[#9E2A2B]">
                          {errors.email}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block text-xs uppercase tracking-[0.16em] text-[#0E0F11] font-medium mb-1"
                      >
                        Phone Number *
                      </label>
                      <input
                        id="contact-phone"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        value={form.phone}
                        onChange={handleChange}
                        placeholder="+91 98XXX XXXXX"
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={errors.phone ? 'err-phone' : undefined}
                        className={`${inputBaseClass} ${
                          errors.phone ? 'border-[#9E2A2B]' : 'border-[var(--border-light)]'
                        }`}
                      />
                      {errors.phone && (
                        <p id="err-phone" className="mt-1 text-xs text-[#9E2A2B]">
                          {errors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-project-type"
                      className="block text-xs uppercase tracking-[0.16em] text-[#0E0F11] font-medium mb-1"
                    >
                      Project Type *
                    </label>
                    <select
                      id="contact-project-type"
                      name="projectType"
                      value={form.projectType}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors.projectType)}
                      aria-describedby={errors.projectType ? 'err-projectType' : undefined}
                      className={`${inputBaseClass} ${
                        errors.projectType ? 'border-[#9E2A2B]' : 'border-[var(--border-light)]'
                      }`}
                    >
                      <option value="">Select scope or model category</option>
                      {CONTACT_CONTENT.projectTypes.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                    {errors.projectType && (
                      <p id="err-projectType" className="mt-1 text-xs text-[#9E2A2B]">
                        {errors.projectType}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs uppercase tracking-[0.16em] text-[#0E0F11] font-medium mb-1"
                    >
                      Project Brief &amp; Target Timeline *
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={3}
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Share approximate dimensions or scale, site area, CAD readiness, and target unveiling date..."
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'err-message' : undefined}
                      className={`${inputBaseClass} resize-y min-h-[84px] ${
                        errors.message ? 'border-[#9E2A2B]' : 'border-[var(--border-light)]'
                      }`}
                    />
                    {errors.message && (
                      <p id="err-message" className="mt-1 text-xs text-[#9E2A2B]">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <div className="pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 min-h-[44px] px-7 bg-[#B8935A] hover:bg-[#C9A46C] text-[#0E0F11] font-medium text-sm sm:text-base tracking-wide rounded-[2px] transition-colors cursor-pointer"
                    >
                      Send Project Enquiry
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                    <p className="text-xs text-[#5E5A52]">
                      NDA available prior to CAD file transfer.
                    </p>
                  </div>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
