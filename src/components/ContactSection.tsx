import { useState, type FormEvent } from 'react';
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  FileText,
  Instagram,
  MapPin,
  Phone,
  User,
} from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';
import {
  buildContactFormWhatsAppUrl,
  buildGeneralWhatsAppUrl,
} from '../utils/whatsapp';
import { CornerFlourish } from './HeritageMotifs';
import { ScrollReveal, SectionHeading } from './MotionPrimitives';
import { WhatsAppIconButton } from '@/components/ui/button-witn-icon';

interface FormState {
  name: string;
  phone: string;
  location: string;
  message: string;
}

interface FormErrors {
  name?: string;
  phone?: string;
  location?: string;
  message?: string;
}

export function ContactSection() {
  const [form, setForm] = useState<FormState>({
    name: '',
    phone: '',
    location: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (form.name.trim().length < 2) {
      next.name = 'Please enter your name.';
    }
    const digits = form.phone.replace(/\D/g, '');
    if (digits.length < 10 || digits.length > 13) {
      next.phone = 'Please enter a valid phone number.';
    }
    if (form.location.trim().length < 2) {
      next.location = 'Please enter your location or city.';
    }
    if (form.message.trim().length < 8) {
      next.message = 'Please share a brief message about what you are looking for.';
    }
    return next;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validation = validate();
    setErrors(validation);
    if (Object.keys(validation).length > 0) return;

    const waUrl = buildContactFormWhatsAppUrl({
      name: form.name.trim(),
      phone: form.phone.trim(),
      location: form.location.trim(),
      message: form.message.trim(),
    });
    window.open(waUrl, '_blank', 'noopener,noreferrer');
    setSubmitted(true);
    setForm({ name: '', phone: '', location: '', message: '' });
  };

  return (
    <section
      id="contact"
      className="relative py-20 sm:py-28 bg-heritage-cream bg-lotus-subtle overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="We Would Love to Welcome You"
          title="Visit Our Store"
          subtitle="Discover our curated traditional and modern decor collections in person at Kollampalayam, Erode, or reach out instantly on WhatsApp."
        />

        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-stretch">
          {/* Left: Store Details Card */}
          <ScrollReveal className="lg:col-span-5 flex flex-col gap-6 min-w-0">
            <div className="relative rounded-3xl border border-heritage-gold/40 bg-heritage-ivory p-5 sm:p-8 shadow-heritage flex-1 flex flex-col justify-between overflow-hidden">
              <CornerFlourish position="tl" />
              <CornerFlourish position="br" />

              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-heritage-maroon">
                  {BUSINESS_INFO.parentCompany}
                </p>
                <h3 className="font-display text-2xl sm:text-3xl font-semibold text-heritage-green-dark mt-2">
                  {BUSINESS_INFO.name}
                </h3>
                <p className="font-serif italic text-lg text-heritage-gold-dark mt-1">
                  {BUSINESS_INFO.tagline}
                </p>

                <div className="h-px w-20 bg-gold-gradient my-5" />

                <ul className="space-y-5 text-sm text-heritage-brown">
                  <li className="flex items-start gap-3.5">
                    <span className="w-10 h-10 rounded-full bg-heritage-green/10 border border-heritage-gold/35 flex items-center justify-center flex-shrink-0 text-heritage-green">
                      <User className="w-4 h-4" />
                    </span>
                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-heritage-brown/65">
                        Proprietor
                      </p>
                      <p className="font-serif text-xl font-semibold text-heritage-green-dark">
                        {BUSINESS_INFO.proprietor}
                      </p>
                      <p className="text-xs text-heritage-brown/75">
                        Serving Since {BUSINESS_INFO.sinceYear}
                      </p>
                    </div>
                  </li>

                  <li className="flex items-start gap-3.5">
                    <span className="w-10 h-10 rounded-full bg-heritage-green/10 border border-heritage-gold/35 flex items-center justify-center flex-shrink-0 text-heritage-green">
                      <Phone className="w-4 h-4" />
                    </span>
                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-heritage-brown/65">
                        Phone &amp; WhatsApp
                      </p>
                      <a
                        href={BUSINESS_INFO.phoneHref}
                        className="font-sans text-base font-semibold text-heritage-green-dark hover:text-heritage-maroon transition-colors"
                      >
                        {BUSINESS_INFO.phoneDisplay}
                      </a>
                    </div>
                  </li>

                  <li className="flex items-start gap-3.5">
                    <span className="w-10 h-10 rounded-full bg-heritage-green/10 border border-heritage-gold/35 flex items-center justify-center flex-shrink-0 text-heritage-green">
                      <MapPin className="w-4 h-4" />
                    </span>
                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-heritage-brown/65">
                        Store Address
                      </p>
                      <a
                        href={BUSINESS_INFO.googleMapsSearchUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-heritage-maroon transition-colors"
                      >
                        <address className="not-italic text-sm leading-relaxed text-heritage-brown-dark mt-0.5 hover:text-heritage-maroon">
                          {BUSINESS_INFO.address.landmark},<br />
                          {BUSINESS_INFO.address.area},<br />
                          {BUSINESS_INFO.address.cityPostal},<br />
                          {BUSINESS_INFO.address.stateCountry}.
                        </address>
                      </a>
                    </div>
                  </li>

                  <li className="flex items-start gap-3.5">
                    <span className="w-10 h-10 rounded-full bg-heritage-green/10 border border-heritage-gold/35 flex items-center justify-center flex-shrink-0 text-heritage-green">
                      <Clock className="w-4 h-4" />
                    </span>
                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-heritage-brown/65">
                        Opening Hours
                      </p>
                      {BUSINESS_INFO.openingHours.length > 0 ? (
                        <ul className="mt-1 space-y-0.5 text-xs text-heritage-brown-dark">
                          {BUSINESS_INFO.openingHours.map((row) => (
                            <li key={row.day} className="flex justify-between gap-4">
                              <span className="font-medium">{row.day}</span>
                              <span>{row.hours}</span>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p className="text-xs text-heritage-brown/80 mt-0.5">
                          Please call or WhatsApp before your visit to confirm store hours.
                        </p>
                      )}
                    </div>
                  </li>
                  {BUSINESS_INFO.gstin && (
                    <li className="flex items-start gap-3.5">
                      <span className="w-10 h-10 rounded-full bg-heritage-green/10 border border-heritage-gold/35 flex items-center justify-center flex-shrink-0 text-heritage-green">
                        <FileText className="w-4 h-4" />
                      </span>
                      <div>
                        <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-heritage-brown/65">
                          GSTIN
                        </p>
                        <p className="font-mono text-sm font-semibold tracking-wider text-heritage-green-dark mt-0.5">
                          {BUSINESS_INFO.gstin}
                        </p>
                      </div>
                    </li>
                  )}
                  {BUSINESS_INFO.instagramUrl && (
                    <li className="flex items-start gap-3.5">
                      <span className="w-10 h-10 rounded-full bg-heritage-green/10 border border-heritage-gold/35 flex items-center justify-center flex-shrink-0 text-heritage-maroon">
                        <Instagram className="w-4 h-4" />
                      </span>
                      <div>
                        <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-heritage-brown/65">
                          Instagram
                        </p>
                        <a
                          href={BUSINESS_INFO.instagramUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-sans text-sm font-semibold text-heritage-green-dark hover:text-heritage-maroon transition-colors inline-flex items-center gap-1.5 mt-0.5"
                        >
                          <span>{BUSINESS_INFO.instagramHandle ?? 'Follow us on Instagram'}</span>
                          <ExternalLink className="w-3.5 h-3.5 opacity-70" />
                        </a>
                      </div>
                    </li>
                  )}
                </ul>
              </div>

              {/* Action buttons */}
              <div className="mt-7 grid sm:grid-cols-2 gap-3">
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-heritage-green bg-heritage-cream px-5 text-xs font-semibold uppercase tracking-[0.14em] text-heritage-green-dark hover:bg-heritage-green hover:text-heritage-ivory transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  Call Now
                </a>
                <WhatsAppIconButton
                  href={buildGeneralWhatsAppUrl()}
                  size="md"
                  variant="green"
                  fullWidth
                >
                  WhatsApp
                </WhatsAppIconButton>
              </div>
            </div>
          </ScrollReveal>

          {/* Right: Inquiry Form */}
          <ScrollReveal delay={0.12} className="lg:col-span-7">
            <div className="rounded-3xl border border-heritage-gold/40 bg-heritage-ivory p-7 sm:p-10 shadow-heritage h-full flex flex-col justify-between">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-heritage-maroon">
                  Quick Enquiry
                </p>
                <h3 className="font-serif text-3xl font-semibold text-heritage-green-dark mt-1.5">
                  Send Us a Message
                </h3>
                <p className="text-sm text-heritage-brown/80 mt-2">
                  Submit your details below and we will open WhatsApp with your message ready to send directly to Kalamkaari Home Decor.
                </p>

                {submitted && (
                  <div
                    role="status"
                    className="mt-5 rounded-2xl border border-emerald-600/30 bg-emerald-50 px-4 py-3 flex items-start gap-3 text-sm text-emerald-900"
                  >
                    <CheckCircle2 className="w-5 h-5 text-emerald-700 mt-0.5 flex-shrink-0" />
                    <p>
                      Thank you! Your inquiry is ready in WhatsApp. You can also call us directly at{' '}
                      <a href={BUSINESS_INFO.phoneHref} className="font-semibold underline">
                        {BUSINESS_INFO.phoneDisplay}
                      </a>
                      .
                    </p>
                  </div>
                )}

                <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-semibold uppercase tracking-[0.14em] text-heritage-green-dark mb-2"
                      >
                        Your Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={form.name}
                        onChange={(e) => {
                          setForm({ ...form, name: e.target.value });
                          if (errors.name) setErrors({ ...errors, name: undefined });
                        }}
                        placeholder="Enter your full name"
                        aria-invalid={Boolean(errors.name)}
                        className={`w-full rounded-xl border bg-heritage-cream px-4 py-3 text-sm text-heritage-brown-dark placeholder:text-heritage-brown/45 focus:outline-none focus:border-heritage-green ${
                          errors.name ? 'border-heritage-maroon' : 'border-heritage-gold/40'
                        }`}
                      />
                      {errors.name && (
                        <p className="mt-1.5 text-xs text-heritage-maroon">{errors.name}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block text-xs font-semibold uppercase tracking-[0.14em] text-heritage-green-dark mb-2"
                      >
                        Phone Number *
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        value={form.phone}
                        onChange={(e) => {
                          setForm({ ...form, phone: e.target.value });
                          if (errors.phone) setErrors({ ...errors, phone: undefined });
                        }}
                        placeholder="+91 98XXX XXXXX"
                        aria-invalid={Boolean(errors.phone)}
                        className={`w-full rounded-xl border bg-heritage-cream px-4 py-3 text-sm text-heritage-brown-dark placeholder:text-heritage-brown/45 focus:outline-none focus:border-heritage-green ${
                          errors.phone ? 'border-heritage-maroon' : 'border-heritage-gold/40'
                        }`}
                      />
                      {errors.phone && (
                        <p className="mt-1.5 text-xs text-heritage-maroon">{errors.phone}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-location"
                      className="block text-xs font-semibold uppercase tracking-[0.14em] text-heritage-green-dark mb-2"
                    >
                      Your Location / City *
                    </label>
                    <input
                      id="contact-location"
                      type="text"
                      value={form.location}
                      onChange={(e) => {
                        setForm({ ...form, location: e.target.value });
                        if (errors.location) setErrors({ ...errors, location: undefined });
                      }}
                      placeholder="e.g., Erode, Coimbatore, Salem, Chennai..."
                      aria-invalid={Boolean(errors.location)}
                      className={`w-full rounded-xl border bg-heritage-cream px-4 py-3 text-sm text-heritage-brown-dark placeholder:text-heritage-brown/45 focus:outline-none focus:border-heritage-green ${
                        errors.location ? 'border-heritage-maroon' : 'border-heritage-gold/40'
                      }`}
                    />
                    {errors.location && (
                      <p className="mt-1.5 text-xs text-heritage-maroon">{errors.location}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-semibold uppercase tracking-[0.14em] text-heritage-green-dark mb-2"
                    >
                      Message / Product or Rental Enquiry *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={form.message}
                      onChange={(e) => {
                        setForm({ ...form, message: e.target.value });
                        if (errors.message) setErrors({ ...errors, message: undefined });
                      }}
                      placeholder="Tell us about the decor category, marriage seer plate rental date, or gifting enquiry..."
                      aria-invalid={Boolean(errors.message)}
                      className={`w-full rounded-xl border bg-heritage-cream px-4 py-3 text-sm text-heritage-brown-dark placeholder:text-heritage-brown/45 focus:outline-none focus:border-heritage-green resize-none ${
                        errors.message ? 'border-heritage-maroon' : 'border-heritage-gold/40'
                      }`}
                    />
                    {errors.message && (
                      <p className="mt-1.5 text-xs text-heritage-maroon">{errors.message}</p>
                    )}
                  </div>

                  <WhatsAppIconButton
                    type="submit"
                    size="md"
                    variant="gold"
                    className="w-full sm:w-fit"
                  >
                    Send Inquiry on WhatsApp
                  </WhatsAppIconButton>
                </form>
              </div>
            </div>
          </ScrollReveal>
        </div>

        {/* Embedded Google Maps */}
        <ScrollReveal delay={0.18} className="mt-10">
          <div className="overflow-hidden rounded-3xl border border-heritage-gold/40 bg-heritage-ivory shadow-heritage">
            <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-4 bg-heritage-green-dark text-heritage-ivory">
              <div className="flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-heritage-gold-light" />
                <span className="text-xs font-medium tracking-[0.14em] uppercase">
                  Kollampalayam, Erode - 2 &bull; Near Lotus Hospital
                </span>
              </div>
              <a
                href={BUSINESS_INFO.googleMapsSearchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-heritage-gold-light hover:underline"
              >
                Open in Google Maps
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
            <iframe
              title="Kalamkaari Home Decor Location Map - Near Lotus Hospital, Kollampalayam, Erode"
              src={BUSINESS_INFO.googleMapsEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-[260px] sm:h-[340px] lg:h-[380px] border-0 grayscale-[12%] contrast-[1.03]"
            />
          </div>
          <p className="mt-2.5 text-center text-[11px] text-heritage-brown/65">
            Click{' '}
            <a
              href={BUSINESS_INFO.googleMapsSearchUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-heritage-green-dark underline"
            >
              Open in Google Maps
            </a>{' '}
            for exact turn-by-turn directions to Kalamkaari Home Decor.
          </p>
        </ScrollReveal>
      </div>
    </section>
  );
}
