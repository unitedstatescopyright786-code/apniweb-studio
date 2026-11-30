import { useState } from 'react';
import { ExternalLink, MapPin, MessageCircle, Plus, Minus, ShoppingBag, Star, Utensils } from 'lucide-react';
import {
  IMAGES,
  WHATSAPP_URL,
  ZAIQA_MENU,
  ZAIQA_REVIEWS,
  ZAIQA_SPECIALS,
  type ZaiqaCategory,
} from '../data/siteData';
import { ResilientImage } from './ResilientImage';

const ZAIQA_LIVE_SITE_URL = 'https://sites.google.com/view/zaiqa-gulberg';

const MENU_CATEGORIES: ZaiqaCategory[] = [
  'All',
  'Karahi & Handi',
  'Biryani',
  'BBQ & Grill',
  'Traditional & Veg',
  'Breads & Sides',
  'Desserts',
];

function formatRs(amount: number): string {
  return `Rs. ${amount.toLocaleString('en-PK')}`;
}

export function ZaiqaDemo() {
  const [activeCategory, setActiveCategory] = useState<ZaiqaCategory>('All');
  const [orderCounts, setOrderCounts] = useState<Record<string, number>>({});

  const filteredItems =
    activeCategory === 'All'
      ? ZAIQA_MENU
      : ZAIQA_MENU.filter((item) => item.category === activeCategory);

  const updateItemCount = (name: string, delta: number) => {
    setOrderCounts((prev) => {
      const next = Math.max(0, (prev[name] || 0) + delta);
      if (next === 0) {
        const copy = { ...prev };
        delete copy[name];
        return copy;
      }
      return { ...prev, [name]: next };
    });
  };

  const selectedEntries = Object.entries(orderCounts);
  const totalItems = selectedEntries.reduce((sum, [, qty]) => sum + qty, 0);
  const totalAmount = selectedEntries.reduce((sum, [name, qty]) => {
    const found = ZAIQA_MENU.find((m) => m.name === name);
    return sum + (found ? found.price * qty : 0);
  }, 0);

  return (
    <article
      id="demo-zaiqa"
      className="overflow-hidden rounded-2xl border border-[#D9DDD6] bg-white shadow-sm"
    >
      {/* Demo Sample Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E5E7EB] bg-[#F5F4EF] px-5 py-3.5 sm:px-8">
        <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#4B5563]">
          <span className="font-semibold text-[#C2410C]">Portfolio Sample 01</span>
          <span aria-hidden="true">·</span>
          <span>Live Restaurant Website Demo</span>
          <span aria-hidden="true">·</span>
          <span>Gulberg, Lahore</span>
        </div>

        <nav aria-label="ZAIQA demo sections" className="flex flex-wrap items-center gap-5 text-xs font-semibold text-[#141A17]">
          <a href="#zaiqa-specials" className="whitespace-nowrap hover:text-[#C2410C] hover:underline">
            Chef&apos;s Specials
          </a>
          <a href="#zaiqa-menu" className="whitespace-nowrap hover:text-[#C2410C] hover:underline">
            Full Menu (23)
          </a>
          <a href="#zaiqa-gallery" className="whitespace-nowrap hover:text-[#C2410C] hover:underline">
            Gallery
          </a>
          <a href="#zaiqa-about" className="whitespace-nowrap hover:text-[#C2410C] hover:underline">
            About &amp; Reviews
          </a>
        </nav>
      </div>

      {/* ZAIQA Hero */}
      <div className="relative min-h-[380px] sm:min-h-[440px]">
        <ResilientImage
          src={IMAGES.zaiqaHero}
          alt="ZAIQA Pakistani Kitchen sizzling Chicken Karahi and Chicken Dum Biryani spread"
          className="absolute inset-0 h-full w-full object-cover"
          fallbackTitle="ZAIQA — Pakistani Kitchen"
          fallbackSubtitle="Asli Desi Zaiqa, Har Bite Mein"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#120E0B]/90 via-[#120E0B]/55 to-[#120E0B]/30" />

        <div className="relative z-10 flex min-h-[380px] flex-col justify-end p-6 text-white sm:min-h-[440px] sm:p-10">
          <p className="text-sm font-medium tracking-wide text-[#FDBA74]">
            ZAIQA — Pakistani Kitchen · MM Alam Road, Gulberg III, Lahore
          </p>
          <h3 className="mt-2 max-w-2xl font-display text-3xl font-bold tracking-tight text-white sm:text-5xl [text-wrap:balance]">
            Asli Desi Zaiqa, Har Bite Mein
          </h3>
          <p className="mt-3 max-w-xl text-base leading-relaxed text-[#E7E5E4]">
            Slow-cooked Lahori Nihari, smoky charcoal BBQ platters, and fresh iron-wok Karahi — served hot for dine-in families and fast takeaway across Gulberg.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-4">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#EA580C] px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#C2410C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Book Table / Order on WhatsApp
            </a>
            <a
              href={ZAIQA_LIVE_SITE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#15803D] px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#166534] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
              View Live ZAIQA Site
            </a>
            <a
              href="#zaiqa-menu"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-white/35 bg-black/30 px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 backdrop-blur-xs transition-colors hover:bg-black/50"
            >
              <Utensils className="h-4 w-4" aria-hidden="true" />
              Browse 23-Item Menu
            </a>
          </div>
        </div>
      </div>

      {/* Chef's Specials */}
      <div id="zaiqa-specials" className="border-b border-[#E5E7EB] px-6 py-10 sm:px-10">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold tracking-wider text-[#C2410C] uppercase">
              House Favorites
            </p>
            <h4 className="mt-1 font-display text-2xl font-bold text-[#141A17] sm:text-3xl">
              Chef&apos;s Specials
            </h4>
          </div>
          <p className="text-sm text-[#4B5563]">
            Prepared fresh to order in pure spices · Dine-in &amp; Takeaway
          </p>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {ZAIQA_SPECIALS.map((special) => (
            <div
              key={special.name}
              className="flex flex-col justify-between rounded-xl border border-[#E5E7EB] bg-[#FAFAF7] p-5"
            >
              <div>
                <div className="flex items-baseline justify-between gap-3">
                  <h5 className="font-display text-lg font-bold text-[#141A17]">
                    {special.name}
                  </h5>
                  <span className="font-display text-base font-bold text-[#C2410C] tabular-nums whitespace-nowrap shrink-0">
                    {formatRs(special.price)}
                  </span>
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-[#4B5563]">
                  {special.description}
                </p>
              </div>
              <div className="mt-4 border-t border-[#E5E7EB] pt-3">
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#15803D] hover:underline"
                >
                  Order on WhatsApp
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Full 23-Item Interactive Menu */}
      <div id="zaiqa-menu" className="border-b border-[#E5E7EB] px-6 py-10 sm:px-10">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-semibold tracking-wider text-[#15803D] uppercase">
              Complete Price List
            </p>
            <h4 className="mt-1 font-display text-2xl font-bold text-[#141A17] sm:text-3xl">
              ZAIQA Full Menu ({ZAIQA_MENU.length} Items)
            </h4>
          </div>

          {/* Interactive Category Filter Buttons */}
          <div
            role="tablist"
            aria-label="Filter ZAIQA menu by category"
            className="flex flex-wrap items-center gap-1.5 rounded-lg bg-[#F3F4F0] p-1"
          >
            {MENU_CATEGORIES.map((category) => {
              const isSelected = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(category)}
                  className={`min-h-[36px] rounded-md px-3 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#15803D] ${
                    isSelected
                      ? 'bg-white text-[#141A17] shadow-xs'
                      : 'text-[#4B5563] hover:text-[#141A17]'
                  }`}
                >
                  {category === 'All' ? `All (${ZAIQA_MENU.length})` : category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Order Tray Preview */}
        {totalItems > 0 && (
          <div className="mt-6 flex flex-col justify-between gap-4 rounded-xl border border-[#15803D]/25 bg-[#F0FDF4] p-4 sm:flex-row sm:items-center">
            <div className="flex items-start gap-3">
              <ShoppingBag className="mt-0.5 h-5 w-5 shrink-0 text-[#15803D]" aria-hidden="true" />
              <div>
                <p className="text-sm font-semibold text-[#141A17]">
                  Demo Order Selection: {totalItems} {totalItems === 1 ? 'item' : 'items'} ·{' '}
                  <span className="tabular-nums text-[#15803D]">{formatRs(totalAmount)}</span>
                </p>
                <p className="mt-0.5 text-xs text-[#4B5563]">
                  {selectedEntries.map(([name, qty]) => `${qty}× ${name}`).join(', ')}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => setOrderCounts({})}
                className="min-h-[40px] rounded-lg border border-[#D1D5DB] bg-white px-3 py-2 text-xs font-semibold text-[#374151] whitespace-nowrap hover:bg-[#F9FAFB]"
              >
                Clear
              </button>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#15803D] px-4 py-2 text-xs font-semibold text-white whitespace-nowrap hover:bg-[#166534]"
              >
                Send Order on WhatsApp
              </a>
            </div>
          </div>
        )}

        <div className="mt-6 grid grid-cols-1 gap-x-8 gap-y-2 md:grid-cols-2">
          {filteredItems.map((item) => {
            const qty = orderCounts[item.name] || 0;
            return (
              <div
                key={item.name}
                className="flex items-center justify-between gap-4 border-b border-[#EFECE6] py-3.5"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-baseline gap-2">
                    <h5 className="font-display text-base font-semibold text-[#141A17]">
                      {item.name}
                    </h5>
                    <span className="text-xs text-[#6B7280]">{item.category}</span>
                  </div>
                  <p className="mt-0.5 text-xs text-[#4B5563]">{item.note}</p>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <span className="font-display text-base font-bold text-[#141A17] tabular-nums whitespace-nowrap">
                    {formatRs(item.price)}
                  </span>

                  <div className="flex items-center gap-1">
                    {qty > 0 ? (
                      <>
                        <button
                          type="button"
                          onClick={() => updateItemCount(item.name, -1)}
                          aria-label={`Remove one ${item.name}`}
                          className="flex h-8 w-8 items-center justify-center rounded-md border border-[#D1D5DB] bg-white text-[#141A17] hover:bg-[#F3F4F0]"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="w-6 text-center text-xs font-bold tabular-nums text-[#15803D]">
                          {qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateItemCount(item.name, 1)}
                          aria-label={`Add one more ${item.name}`}
                          className="flex h-8 w-8 items-center justify-center rounded-md border border-[#15803D] bg-[#15803D] text-white hover:bg-[#166534]"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </>
                    ) : (
                      <button
                        type="button"
                        onClick={() => updateItemCount(item.name, 1)}
                        aria-label={`Add ${item.name} to demo order`}
                        className="flex h-8 w-8 items-center justify-center rounded-md border border-[#E5E7EB] bg-[#FAFAF7] text-[#374151] transition-colors hover:border-[#15803D] hover:text-[#15803D]"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* ZAIQA Gallery */}
      <div id="zaiqa-gallery" className="border-b border-[#E5E7EB] bg-[#FAFAF7] px-6 py-10 sm:px-10">
        <p className="text-xs font-semibold tracking-wider text-[#C2410C] uppercase">
          Visual Showcase
        </p>
        <h4 className="mt-1 font-display text-2xl font-bold text-[#141A17] sm:text-3xl">
          From Our Kitchen &amp; Charcoal Grill
        </h4>

        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
          <figure className="overflow-hidden rounded-xl border border-[#E5E7EB] bg-white">
            <ResilientImage
              src={IMAGES.zaiqaHero}
              alt="Chicken Karahi and Chicken Dum Biryani served with Garlic Naan"
              className="aspect-[4/3] w-full object-cover"
              fallbackTitle="Signature Karahi & Biryani"
            />
            <figcaption className="p-4">
              <p className="font-display text-base font-semibold text-[#141A17]">
                Iron-Wok Karahi &amp; Dum Biryani
              </p>
              <p className="mt-1 text-xs text-[#4B5563]">
                Cooked fresh for every table · Served with mint raita &amp; garlic naan
              </p>
            </figcaption>
          </figure>

          <figure className="overflow-hidden rounded-xl border border-[#E5E7EB] bg-white">
            <ResilientImage
              src={IMAGES.zaiqaBbq}
              alt="ZAIQA Charcoal BBQ Platter with Seekh Kabab, Malai Boti, and Chicken Tikka"
              className="aspect-[4/3] w-full object-cover"
              fallbackTitle="Live Charcoal BBQ Platter"
            />
            <figcaption className="p-4">
              <p className="font-display text-base font-semibold text-[#141A17]">
                Live Charcoal BBQ Platter
              </p>
              <p className="mt-1 text-xs text-[#4B5563]">
                Seekh Kabab, Malai Boti &amp; Chicken Tikka · Rs. 1,999
              </p>
            </figcaption>
          </figure>

          <figure className="overflow-hidden rounded-xl border border-[#E5E7EB] bg-white">
            <ResilientImage
              src={IMAGES.zaiqaDessert}
              alt="Gulab Jamun Kulfi garnished with pistachios and saffron"
              className="aspect-[4/3] w-full object-cover"
              fallbackTitle="Gulab Jamun Kulfi"
            />
            <figcaption className="p-4">
              <p className="font-display text-base font-semibold text-[#141A17]">
                Gulab Jamun Kulfi &amp; Kheer
              </p>
              <p className="mt-1 text-xs text-[#4B5563]">
                House-made pistachio kulfi &amp; warm saffron gulab jamun · Rs. 350
              </p>
            </figcaption>
          </figure>
        </div>
      </div>

      {/* About ZAIQA & Customer Reviews + WhatsApp Booking */}
      <div id="zaiqa-about" className="grid grid-cols-1 gap-8 px-6 py-10 sm:px-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="text-xs font-semibold tracking-wider text-[#15803D] uppercase">
            About ZAIQA
          </p>
          <h4 className="mt-1 font-display text-2xl font-bold text-[#141A17]">
            A Family Table in Gulberg, Lahore
          </h4>
          <p className="mt-3 text-sm leading-relaxed text-[#4B5563]">
            Located in the heart of Gulberg III, Lahore, ZAIQA — Pakistani Kitchen brings together slow-simmered traditional Nihari and Haleem, sizzling iron-wok Karahi, and live charcoal BBQ in a welcoming family dining hall.
          </p>
          <div className="mt-4 flex items-center gap-2 text-sm font-medium text-[#141A17]">
            <MapPin className="h-4 w-4 text-[#C2410C]" aria-hidden="true" />
            <span>Gulberg III, Lahore · Open Daily 12:30 PM – 12:30 AM</span>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#15803D] px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#166534]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Reserve a Table on WhatsApp
            </a>
            <a
              href={ZAIQA_LIVE_SITE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#D1D5DB] bg-white px-5 py-2.5 text-sm font-semibold text-[#141A17] whitespace-nowrap transition-colors hover:border-[#EA580C] hover:text-[#C2410C]"
            >
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
              View Live ZAIQA Site
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
          {ZAIQA_REVIEWS.map((review) => (
            <div
              key={review.name}
              className="flex flex-col justify-between rounded-xl border border-[#E5E7EB] bg-[#FAFAF7] p-5"
            >
              <div>
                <div className="flex items-center gap-1 text-[#EA580C]" aria-label="5 out of 5 stars">
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <Star key={idx} className="h-4 w-4 fill-current" aria-hidden="true" />
                  ))}
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[#1F2937]">
                  &ldquo;{review.quote}&rdquo;
                </p>
              </div>
              <div className="mt-4 border-t border-[#E5E7EB] pt-3">
                <p className="font-display text-sm font-bold text-[#141A17]">{review.name}</p>
                <p className="text-xs text-[#6B7280]">{review.context}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </article>
  );
}
