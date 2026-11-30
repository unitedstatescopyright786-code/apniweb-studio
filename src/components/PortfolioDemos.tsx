import { useState } from 'react';
import { Calendar, CheckCircle2, MapPin, MessageCircle, Sparkles } from 'lucide-react';
import {
  IMAGES,
  NOOR_SALON_SERVICES,
  SMILECARE_SERVICES,
  WHATSAPP_URL,
  type NoorService,
} from '../data/siteData';
import { ResilientImage } from './ResilientImage';
import { ZaiqaDemo } from './ZaiqaDemo';

const NOOR_CATEGORIES: NoorService['category'][] = [
  'Haircut & Styling',
  'Facial & Glow',
  'Bridal Packages',
];

const TIME_SLOTS = ['11:00 AM', '02:00 PM', '05:00 PM', '07:30 PM'];

export function PortfolioDemos() {
  const [noorCategory, setNoorCategory] = useState<NoorService['category']>('Haircut & Styling');
  const [selectedDentalService, setSelectedDentalService] = useState(SMILECARE_SERVICES[0].id);
  const [selectedTimeSlot, setSelectedTimeSlot] = useState(TIME_SLOTS[1]);
  const [bookingConfirmed, setBookingConfirmed] = useState(false);

  const visibleNoorServices = NOOR_SALON_SERVICES.filter(
    (service) => service.category === noorCategory,
  );

  const activeDental =
    SMILECARE_SERVICES.find((s) => s.id === selectedDentalService) || SMILECARE_SERVICES[0];

  return (
    <section id="portfolio" className="border-t border-[#E5E7EB] bg-[#F5F4EF] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold tracking-wider text-[#15803D] uppercase">
            Portfolio Samples &amp; Live Demos
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#141A17] sm:text-4xl [text-wrap:balance]">
            See What Your Business Website Can Look Like
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#4B5563]">
            Below are three interactive portfolio demo websites built for Pakistani local businesses — complete with mobile-friendly menus, service lists, galleries, and instant WhatsApp booking.
          </p>
        </div>

        {/* Demo 01: Full ZAIQA Restaurant Demo */}
        <div className="mt-10">
          <ZaiqaDemo />
        </div>

        {/* Demo 02 & Demo 03: NOOR Salon & SmileCare Dental */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2">
          {/* Demo 02: NOOR Salon */}
          <article
            id="demo-noor"
            className="flex flex-col justify-between overflow-hidden rounded-2xl border border-[#D9DDD6] bg-white shadow-sm"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E5E7EB] bg-[#FAF7F2] px-6 py-3.5">
                <div className="flex items-center gap-2 text-xs font-medium text-[#4B5563]">
                  <span className="font-semibold text-[#C2410C]">Portfolio Sample 02</span>
                  <span aria-hidden="true">·</span>
                  <span>Salon Website Demo</span>
                </div>
                <span className="text-xs font-medium text-[#6B7280]">DHA Phase 5, Lahore</span>
              </div>

              <div className="relative h-60 w-full overflow-hidden">
                <ResilientImage
                  src={IMAGES.noorSalon}
                  alt="NOOR Salon interior with arched mirrors and warm styling chairs"
                  className="h-full w-full object-cover"
                  fallbackTitle="NOOR Salon & Bridal Studio"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1C1612]/85 via-[#1C1612]/35 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                  <h3 className="font-display text-2xl font-bold">NOOR Salon &amp; Bridal Studio</h3>
                  <p className="mt-1 text-sm text-[#F3EDE6]">
                    Haircut, styling, signature facials &amp; bespoke bridal makeovers
                  </p>
                </div>
              </div>

              <div className="p-6">
                {/* Interactive Salon Service Tabs */}
                <div
                  role="tablist"
                  aria-label="NOOR Salon service categories"
                  className="flex flex-wrap gap-1.5 rounded-lg bg-[#F5F4EF] p-1"
                >
                  {NOOR_CATEGORIES.map((category) => {
                    const isActive = noorCategory === category;
                    return (
                      <button
                        key={category}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setNoorCategory(category)}
                        className={`min-h-[36px] flex-1 rounded-md px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors ${
                          isActive
                            ? 'bg-white text-[#141A17] shadow-xs'
                            : 'text-[#4B5563] hover:text-[#141A17]'
                        }`}
                      >
                        {category}
                      </button>
                    );
                  })}
                </div>

                <div className="mt-5 space-y-3">
                  {visibleNoorServices.map((service) => (
                    <div
                      key={service.name}
                      className="rounded-xl border border-[#E5E7EB] bg-[#FAFAF7] p-4"
                    >
                      <div className="flex items-baseline justify-between gap-3">
                        <h4 className="font-display text-base font-bold text-[#141A17]">
                          {service.name}
                        </h4>
                        <span className="font-display text-sm font-bold text-[#C2410C] tabular-nums whitespace-nowrap shrink-0">
                          {service.price}
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-[#6B7280]">Duration: {service.duration}</p>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#4B5563]">
                        {service.detail}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Salon Gallery Strip */}
                <div className="mt-6 border-t border-[#E5E7EB] pt-5">
                  <p className="text-xs font-semibold tracking-wider text-[#6B7280] uppercase">
                    Salon Lookbook Gallery
                  </p>
                  <div className="mt-3 grid grid-cols-3 gap-3">
                    <div className="overflow-hidden rounded-lg border border-[#E5E7EB]">
                      <ResilientImage
                        src={IMAGES.noorSalon}
                        alt="NOOR Salon studio mirrors"
                        className="aspect-square w-full object-cover"
                        fallbackTitle="Studio Suite"
                      />
                    </div>
                    <div className="flex aspect-square flex-col justify-between rounded-lg border border-[#E5E7EB] bg-[#FAF4EC] p-3">
                      <Sparkles className="h-4 w-4 text-[#C2410C]" aria-hidden="true" />
                      <div>
                        <p className="font-display text-xs font-bold text-[#141A17]">
                          Bridal Trials
                        </p>
                        <p className="text-[11px] text-[#4B5563]">By appointment</p>
                      </div>
                    </div>
                    <div className="flex aspect-square flex-col justify-between rounded-lg border border-[#E5E7EB] bg-[#F1F5F0] p-3">
                      <MapPin className="h-4 w-4 text-[#15803D]" aria-hidden="true" />
                      <div>
                        <p className="font-display text-xs font-bold text-[#141A17]">
                          Private Room
                        </p>
                        <p className="text-[11px] text-[#4B5563]">Hijab-friendly</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="border-t border-[#E5E7EB] bg-[#FAFAF7] px-6 py-4">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#EA580C] px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#C2410C]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Book NOOR Salon on WhatsApp
              </a>
            </div>
          </article>

          {/* Demo 03: SmileCare Dental */}
          <article
            id="demo-smilecare"
            className="flex flex-col justify-between overflow-hidden rounded-2xl border border-[#D9DDD6] bg-white shadow-sm"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E5E7EB] bg-[#F2F7F4] px-6 py-3.5">
                <div className="flex items-center gap-2 text-xs font-medium text-[#4B5563]">
                  <span className="font-semibold text-[#15803D]">Portfolio Sample 03</span>
                  <span aria-hidden="true">·</span>
                  <span>Dental Clinic Website Demo</span>
                </div>
                <span className="text-xs font-medium text-[#6B7280]">F-10 Markaz, Islamabad</span>
              </div>

              <div className="relative h-60 w-full overflow-hidden">
                <ResilientImage
                  src={IMAGES.smileCare}
                  alt="SmileCare Dental modern bright treatment suite"
                  className="h-full w-full object-cover"
                  fallbackTitle="SmileCare Dental Clinic"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0E1E16]/85 via-[#0E1E16]/35 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                  <h3 className="font-display text-2xl font-bold">SmileCare Dental Clinic</h3>
                  <p className="mt-1 text-sm text-[#E5EFE8]">
                    Gentle checkups, ultrasonic cleaning, teeth whitening &amp; braces
                  </p>
                </div>
              </div>

              <div className="p-6">
                <p className="text-xs font-semibold tracking-wider text-[#15803D] uppercase">
                  1. Choose Treatment
                </p>
                <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {SMILECARE_SERVICES.map((service) => {
                    const isSelected = selectedDentalService === service.id;
                    return (
                      <button
                        key={service.id}
                        type="button"
                        onClick={() => {
                          setSelectedDentalService(service.id);
                          setBookingConfirmed(false);
                        }}
                        className={`flex flex-col justify-between rounded-xl border p-3.5 text-left transition-colors ${
                          isSelected
                            ? 'border-[#15803D] bg-[#F0FDF4]'
                            : 'border-[#E5E7EB] bg-[#FAFAF7] hover:border-[#9CA3AF]'
                        }`}
                      >
                        <div className="flex items-baseline justify-between gap-2">
                          <span className="font-display text-sm font-bold text-[#141A17]">
                            {service.title}
                          </span>
                        </div>
                        <div className="mt-2 flex items-center justify-between text-xs text-[#4B5563]">
                          <span>{service.duration}</span>
                          <span className="font-semibold text-[#15803D] tabular-nums">
                            {service.fee}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>

                <p className="mt-3 text-sm leading-relaxed text-[#4B5563]">{activeDental.summary}</p>

                {/* Interactive Time Slot Selector */}
                <div className="mt-5 border-t border-[#E5E7EB] pt-5">
                  <p className="text-xs font-semibold tracking-wider text-[#15803D] uppercase">
                    2. Pick Preferred Slot
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {TIME_SLOTS.map((slot) => {
                      const active = selectedTimeSlot === slot;
                      return (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => {
                            setSelectedTimeSlot(slot);
                            setBookingConfirmed(false);
                          }}
                          className={`min-h-[38px] rounded-lg border px-3 py-1.5 text-xs font-semibold tabular-nums whitespace-nowrap transition-colors ${
                            active
                              ? 'border-[#15803D] bg-[#15803D] text-white'
                              : 'border-[#E5E7EB] bg-white text-[#374151] hover:border-[#15803D]'
                          }`}
                        >
                          {slot}
                        </button>
                      );
                    })}
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#E5E7EB] bg-[#FAFAF7] p-4">
                    <div className="flex items-center gap-2.5">
                      <Calendar className="h-4 w-4 shrink-0 text-[#15803D]" aria-hidden="true" />
                      <div className="text-xs text-[#374151]">
                        <span className="font-semibold text-[#141A17]">{activeDental.title}</span>
                        <span> · </span>
                        <span className="tabular-nums">{selectedTimeSlot}</span>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setBookingConfirmed(true)}
                      className="min-h-[36px] rounded-md border border-[#15803D] bg-white px-3 py-1.5 text-xs font-semibold text-[#15803D] whitespace-nowrap hover:bg-[#F0FDF4]"
                    >
                      Preview Appointment
                    </button>
                  </div>

                  {bookingConfirmed && (
                    <div className="mt-3 flex items-start gap-2 rounded-lg border border-[#15803D]/30 bg-[#F0FDF4] p-3 text-xs text-[#14532D]">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                      <p>
                        Demo slot selected for <strong>{activeDental.title}</strong> at{' '}
                        <strong>{selectedTimeSlot}</strong>. On a real clinic site, clicking below sends this booking straight to your clinic WhatsApp.
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="border-t border-[#E5E7EB] bg-[#FAFAF7] px-6 py-4">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#15803D] px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#166534]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Book SmileCare Appointment on WhatsApp
              </a>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
