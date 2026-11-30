import { useState, type FormEvent } from 'react';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  MessageCircle,
  Phone,
  Star,
} from 'lucide-react';
import { Header } from './components/Header';
import { PortfolioDemos } from './components/PortfolioDemos';
import { ResilientImage } from './components/ResilientImage';
import {
  CLIENT_TESTIMONIALS,
  CONTACT_LINE,
  CONTACT_PHONE,
  HOW_IT_WORKS,
  IMAGES,
  SERVICES,
  WHATSAPP_URL,
  WHY_CHOOSE_US,
} from './data/siteData';

export default function App() {
  const [businessName, setBusinessName] = useState('');
  const [businessCategory, setBusinessCategory] = useState('Restaurant');
  const [city, setCity] = useState('');
  const [formError, setFormError] = useState('');
  const [formSubmitted, setFormSubmitted] = useState(false);

  const handleInquirySubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!businessName.trim() || !city.trim()) {
      setFormError('Please enter your business name and city before continuing.');
      setFormSubmitted(false);
      return;
    }
    setFormError('');
    setFormSubmitted(true);
  };

  return (
    <div id="top" className="min-h-screen bg-[#FAFAF7] text-[#141A17]">
      <Header />

      <main>
        {/* 1) Hero Section */}
        <section className="mx-auto max-w-6xl px-4 pt-10 pb-16 sm:px-6 sm:pt-16 sm:pb-24">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="flex flex-col justify-center lg:col-span-6">
              <p className="text-sm font-semibold text-[#15803D]">
                Pakistan Business Web Studio · Fast Mobile-First Websites
              </p>
              <h1 className="mt-3 font-display text-[clamp(2.25rem,4vw,3.6rem)] leading-[1.08] font-bold tracking-tight text-[#141A17] [text-wrap:balance]">
                Apni Business ke liye Website Banwayen
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-[#4B5563] sm:text-lg">
                We build fast, beautiful, mobile-friendly websites for restaurants, salons, dental clinics, shops and boutiques — ready to bring you more customers on WhatsApp.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-lg bg-[#15803D] px-6 py-3 text-base font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#166534] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#15803D]"
                >
                  <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  WhatsApp par Rabta Karein
                </a>

                <a
                  href={`tel:${CONTACT_PHONE}`}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg border border-[#D1D5DB] bg-white px-5 py-3 text-base font-semibold text-[#141A17] tabular-nums whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#EA580C] hover:text-[#C2410C]"
                >
                  <Phone className="h-4 w-4 text-[#EA580C]" aria-hidden="true" />
                  {CONTACT_PHONE}
                </a>
              </div>

              <div className="mt-6 rounded-xl border border-[#E5E7EB] bg-white px-4 py-3.5">
                <p className="text-sm font-semibold text-[#141A17] sm:text-base">
                  {CONTACT_LINE}
                </p>
                <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-medium text-[#4B5563]">
                  <a href="#demo-zaiqa" className="text-[#C2410C] hover:underline">
                    View ZAIQA Restaurant Demo
                  </a>
                  <span aria-hidden="true">·</span>
                  <a href="#demo-noor" className="text-[#15803D] hover:underline">
                    NOOR Salon Demo
                  </a>
                  <span aria-hidden="true">·</span>
                  <a href="#demo-smilecare" className="text-[#15803D] hover:underline">
                    SmileCare Dental Demo
                  </a>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="h-full min-h-[300px] overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-sm">
                <ResilientImage
                  src={IMAGES.heroShowcase}
                  alt="Laptop and smartphone showcasing mobile-friendly local business websites"
                  className="h-full w-full object-cover"
                  fallbackTitle="Apni Business ke liye Website Banwayen"
                  fallbackSubtitle="Mobile-ready websites connected directly to WhatsApp"
                />
              </div>
            </div>
          </div>
        </section>

        {/* 2) Services Section */}
        <section id="services" className="border-t border-[#E5E7EB] bg-white py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold tracking-wider text-[#C2410C] uppercase">
                  Website Services
                </p>
                <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#141A17] sm:text-4xl [text-wrap:balance]">
                  Tailored Websites for Pakistani Local Businesses
                </h2>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-[#4B5563]">
                Every website is designed to open fast on mobile phones and turn visitors into WhatsApp inquiries and orders.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
              {SERVICES.map((service) => {
                const isOrange = service.accentTone === 'orange';
                return (
                  <article
                    key={service.id}
                    className="flex flex-col justify-between rounded-2xl border border-[#E5E7EB] bg-[#FAFAF7] p-6 sm:p-8"
                  >
                    <div>
                      <div className="flex items-baseline justify-between gap-4">
                        <h3 className="font-display text-2xl font-bold text-[#141A17]">
                          {service.number}. {service.title}
                        </h3>
                      </div>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#4B5563] sm:text-base">
                        {service.summary}
                      </p>

                      <ul className="mt-6 space-y-2.5 border-t border-[#E5E7EB] pt-5">
                        {service.features.map((feature) => (
                          <li
                            key={feature}
                            className="flex items-start gap-2.5 text-sm text-[#1F2937]"
                          >
                            <Check
                              className={`mt-0.5 h-4 w-4 shrink-0 ${
                                isOrange ? 'text-[#EA580C]' : 'text-[#15803D]'
                              }`}
                              aria-hidden="true"
                            />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-7 flex items-center justify-between border-t border-[#E5E7EB] pt-5">
                      <a
                        href={WHATSAPP_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex min-h-[40px] items-center gap-2 text-sm font-semibold whitespace-nowrap transition-colors ${
                          isOrange
                            ? 'text-[#C2410C] hover:text-[#9A3412]'
                            : 'text-[#15803D] hover:text-[#14532D]'
                        }`}
                      >
                        Get {service.title} on WhatsApp
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </a>
                      <a
                        href="#portfolio"
                        className="text-xs font-medium text-[#6B7280] hover:text-[#141A17] hover:underline"
                      >
                        See Samples
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* 3) How It Works Section */}
        <section id="how-it-works" className="border-t border-[#E5E7EB] bg-[#FAFAF7] py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wider text-[#15803D] uppercase">
                Simple 3-Step Process
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#141A17] sm:text-4xl [text-wrap:balance]">
                How It Works
              </h2>
              <p className="mt-3 text-base text-[#4B5563]">
                No complicated meetings or technical headaches. Start right from WhatsApp.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
              {HOW_IT_WORKS.map((item, idx) => (
                <div
                  key={item.step}
                  className="flex flex-col justify-between rounded-2xl border border-[#E5E7EB] bg-white p-6 sm:p-7"
                >
                  <div>
                    <span
                      className={`font-display text-3xl font-bold tabular-nums ${
                        idx === 1 ? 'text-[#EA580C]' : 'text-[#15803D]'
                      }`}
                    >
                      {item.step}
                    </span>
                    <h3 className="mt-3 font-display text-xl font-bold text-[#141A17]">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#4B5563] sm:text-base">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4) Portfolio Demos (ZAIQA full demo + NOOR Salon + SmileCare Dental) */}
        <PortfolioDemos />

        {/* 5) Why Choose Us & Customer Reviews */}
        <section id="reviews" className="border-t border-[#E5E7EB] bg-white py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <p className="text-xs font-semibold tracking-wider text-[#C2410C] uppercase">
                  Why Choose Us
                </p>
                <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#141A17] sm:text-4xl [text-wrap:balance]">
                  Built to Bring Real Customers to Your WhatsApp
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[#4B5563]">
                  We focus on clean design, fast mobile loading, and effortless customer contact — everything a growing business in Pakistan needs.
                </p>

                <div className="mt-8 space-y-5">
                  {WHY_CHOOSE_US.map((point) => (
                    <div key={point.title} className="border-b border-[#EFECE6] pb-4 last:border-b-0">
                      <h3 className="font-display text-base font-bold text-[#141A17]">
                        {point.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-[#4B5563]">
                        {point.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-7">
                <p className="text-xs font-semibold tracking-wider text-[#15803D] uppercase">
                  Client Results &amp; Reviews
                </p>
                <h3 className="mt-2 font-display text-2xl font-bold text-[#141A17]">
                  Trusted by Restaurant, Salon &amp; Clinic Owners
                </h3>

                <div className="mt-6 space-y-5">
                  {CLIENT_TESTIMONIALS.map((item) => (
                    <article
                      key={item.name}
                      className="rounded-2xl border border-[#E5E7EB] bg-[#FAFAF7] p-6"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-1 text-[#EA580C]" aria-label="5 out of 5 stars">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <Star key={i} className="h-4 w-4 fill-current" aria-hidden="true" />
                          ))}
                        </div>
                        <span className="text-xs font-semibold text-[#15803D]">
                          {item.outcome}
                        </span>
                      </div>
                      <p className="mt-3 text-sm leading-relaxed text-[#1F2937] sm:text-base">
                        &ldquo;{item.quote}&rdquo;
                      </p>
                      <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-[#4B5563]">
                        <span className="font-display text-sm font-bold text-[#141A17]">
                          {item.name}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{item.role}</span>
                        <span aria-hidden="true">·</span>
                        <span>{item.city}</span>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 6) Contact Section */}
        <section id="contact" className="border-t border-[#E5E7EB] bg-[#14221A] py-16 text-white sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-6">
                <p className="text-xs font-semibold tracking-wider text-[#FDBA74] uppercase">
                  Direct Contact
                </p>
                <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl [text-wrap:balance]">
                  Ready to Launch Your Business Website?
                </h2>
                <p className="mt-4 text-lg font-medium leading-relaxed text-[#ECFDF5]">
                  {CONTACT_LINE}
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-4">
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-lg bg-[#EA580C] px-6 py-3 text-base font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#C2410C]"
                  >
                    <MessageCircle className="h-5 w-5" aria-hidden="true" />
                    Message on WhatsApp
                  </a>

                  <a
                    href={`tel:${CONTACT_PHONE}`}
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg border border-white/25 bg-white/10 px-5 py-3 text-base font-semibold text-white tabular-nums whitespace-nowrap shrink-0 transition-colors hover:bg-white/20"
                  >
                    <Phone className="h-4 w-4 text-[#FDBA74]" aria-hidden="true" />
                    Call {CONTACT_PHONE}
                  </a>
                </div>

                <p className="mt-5 text-sm text-[#D1FAE5]/80">
                  Direct WhatsApp Link:{' '}
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline underline-offset-4 hover:text-white"
                  >
                    {WHATSAPP_URL}
                  </a>
                </p>
              </div>

              <div className="lg:col-span-6">
                <form
                  onSubmit={handleInquirySubmit}
                  noValidate
                  className="rounded-2xl border border-white/15 bg-white p-6 text-[#141A17] sm:p-8"
                >
                  <h3 className="font-display text-xl font-bold text-[#141A17]">
                    Quick Website Request
                  </h3>
                  <p className="mt-1 text-sm text-[#4B5563]">
                    Prepare your business details and continue straight to WhatsApp on {CONTACT_PHONE}.
                  </p>

                  <div className="mt-5 space-y-4">
                    <div>
                      <label
                        htmlFor="business-name"
                        className="block text-xs font-semibold text-[#374151]"
                      >
                        Business Name
                      </label>
                      <input
                        id="business-name"
                        type="text"
                        value={businessName}
                        onChange={(e) => setBusinessName(e.target.value)}
                        placeholder="e.g., Al-Noor Karahi or Grace Salon"
                        className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[#D1D5DB] bg-[#FAFAF7] px-3.5 text-sm text-[#141A17] focus:border-[#15803D] focus:outline-none"
                      />
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="business-category"
                          className="block text-xs font-semibold text-[#374151]"
                        >
                          Business Type
                        </label>
                        <select
                          id="business-category"
                          value={businessCategory}
                          onChange={(e) => setBusinessCategory(e.target.value)}
                          className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[#D1D5DB] bg-[#FAFAF7] px-3.5 text-sm text-[#141A17] focus:border-[#15803D] focus:outline-none"
                        >
                          <option value="Restaurant">Restaurant</option>
                          <option value="Salon">Salon / Beauty Studio</option>
                          <option value="Dental Clinic">Dental Clinic</option>
                          <option value="Shop / Boutique">Shop / Boutique</option>
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="business-city"
                          className="block text-xs font-semibold text-[#374151]"
                        >
                          City
                        </label>
                        <input
                          id="business-city"
                          type="text"
                          value={city}
                          onChange={(e) => setCity(e.target.value)}
                          placeholder="e.g., Lahore, Karachi, Islamabad"
                          className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[#D1D5DB] bg-[#FAFAF7] px-3.5 text-sm text-[#141A17] focus:border-[#15803D] focus:outline-none"
                        />
                      </div>
                    </div>

                    {formError && (
                      <p role="alert" className="text-xs font-medium text-[#B91C1C]">
                        {formError}
                      </p>
                    )}

                    {formSubmitted && (
                      <div className="rounded-xl border border-[#15803D]/30 bg-[#F0FDF4] p-4 text-sm text-[#14532D]">
                        <div className="flex items-start gap-2">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                          <div>
                            <p className="font-semibold">
                              Details ready for {businessName} ({businessCategory}, {city})
                            </p>
                            <p className="mt-1 text-xs text-[#166534]">
                              Click below to chat directly on WhatsApp ({CONTACT_PHONE}).
                            </p>
                            <a
                              href={WHATSAPP_URL}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="mt-3 inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#15803D] px-4 py-2 text-xs font-semibold text-white hover:bg-[#166534]"
                            >
                              <MessageCircle className="h-4 w-4" aria-hidden="true" />
                              Open WhatsApp Chat ({CONTACT_PHONE})
                            </a>
                          </div>
                        </div>
                      </div>
                    )}

                    <button
                      type="submit"
                      className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg bg-[#15803D] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#166534]"
                    >
                      Prepare Website Inquiry
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-[#E5E7EB] bg-[#FAFAF7] py-8">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-4 px-4 text-sm text-[#4B5563] sm:flex-row sm:items-center sm:px-6">
          <div>
            <p className="font-display font-bold text-[#141A17]">ApniWeb Studio</p>
            <p className="mt-0.5 text-xs text-[#6B7280]">{CONTACT_LINE}</p>
          </div>
          <div className="flex flex-wrap items-center gap-5 text-xs font-medium">
            <a href="#services" className="hover:text-[#15803D]">
              Services
            </a>
            <a href="#portfolio" className="hover:text-[#15803D]">
              Portfolio Demos
            </a>
            <a href="#contact" className="hover:text-[#15803D]">
              Contact
            </a>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#15803D] hover:underline"
            >
              WhatsApp: {CONTACT_PHONE}
            </a>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button (compact on mobile to stay well within 15% sticky height cap) */}
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Chat on WhatsApp ${CONTACT_PHONE}`}
        className="fixed right-4 bottom-4 z-50 inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#15803D] text-white shadow-lg transition-transform duration-150 hover:scale-105 hover:bg-[#166534] sm:h-auto sm:w-auto sm:gap-2 sm:rounded-full sm:px-5 sm:py-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#15803D]"
      >
        <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
        <span className="hidden text-sm font-semibold whitespace-nowrap sm:inline">
          WhatsApp · {CONTACT_PHONE}
        </span>
      </a>
    </div>
  );
}
