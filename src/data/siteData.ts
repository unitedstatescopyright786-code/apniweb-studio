export const CONTACT_PHONE = '03440330918';
export const WHATSAPP_URL = 'https://wa.me/923440330918';
export const CONTACT_LINE = 'Kisi ko website banwani ho to is number par rabta karein: 03440330918';

export const IMAGES = {
  heroShowcase: '/src/assets/images/hero_business_showcase_1796039391872.jpg',
  zaiqaHero: '/src/assets/images/zaiqa_hero_feast_1796039392320.jpg',
  zaiqaBbq: '/src/assets/images/zaiqa_bbq_platter_1796039393519.jpg',
  zaiqaDessert: '/src/assets/images/zaiqa_gulab_jamun_kulfi_1796039393758.jpg',
  noorSalon: '/src/assets/images/noor_salon_interior_1796039393978.jpg',
  smileCare: '/src/assets/images/smilecare_dental_clinic_1796039395304.jpg',
} as const;

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  summary: string;
  features: string[];
  accentTone: 'green' | 'orange';
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'restaurant',
    number: '01',
    title: 'Restaurant Websites',
    summary: 'Digital menu, table booking, and direct WhatsApp food orders without heavy commission fees.',
    features: [
      'Full online menu with clear Rs. pricing',
      'Direct WhatsApp ordering & table booking',
      'Mouth-watering food gallery & customer reviews',
      'Google Maps pin & mobile-friendly design',
    ],
    accentTone: 'orange',
  },
  {
    id: 'salon',
    number: '02',
    title: 'Salon Websites',
    summary: 'Showcase bridal makeovers, facial packages, and accept instant WhatsApp appointment bookings.',
    features: [
      'Service rate card & bridal package menu',
      'Before & after lookbook gallery',
      'Instant WhatsApp appointment booking',
      'Client reviews & Google Maps directions',
    ],
    accentTone: 'green',
  },
  {
    id: 'dental',
    number: '03',
    title: 'Dental Clinic Websites',
    summary: 'Build patient trust with clear treatment guides, doctor profiles, and fast slot booking.',
    features: [
      'Treatment list for checkup, whitening & braces',
      'Easy online appointment & WhatsApp booking',
      'Clinic hygiene gallery & verified patient reviews',
      'Google Maps location & mobile-friendly layout',
    ],
    accentTone: 'green',
  },
  {
    id: 'boutique',
    number: '04',
    title: 'Shop / Boutique Websites',
    summary: 'Display your latest stitched, unstitched, or retail collection ready for quick WhatsApp orders.',
    features: [
      'Clean product catalog with sizes & prices',
      'One-tap WhatsApp ordering for every item',
      'High-resolution collection gallery & reviews',
      'Store timings, Google Maps & mobile speed',
    ],
    accentTone: 'orange',
  },
];

export interface HowItWorksStep {
  step: string;
  title: string;
  description: string;
}

export const HOW_IT_WORKS: HowItWorksStep[] = [
  {
    step: '01',
    title: 'WhatsApp Us',
    description:
      'Send a quick message on 03440330918 or click any WhatsApp button to tell us about your business.',
  },
  {
    step: '02',
    title: 'Share Your Business Details',
    description:
      'Send your menu, price list, services, photos, and clinic or shop location right inside WhatsApp.',
  },
  {
    step: '03',
    title: 'Get Your Website Live in a Few Days',
    description:
      'We design, build, and launch your fast mobile-friendly website connected directly to your WhatsApp.',
  },
];

export type ZaiqaCategory =
  | 'All'
  | 'Karahi & Handi'
  | 'Biryani'
  | 'BBQ & Grill'
  | 'Traditional & Veg'
  | 'Breads & Sides'
  | 'Desserts';

export interface ZaiqaMenuItem {
  name: string;
  price: number;
  category: Exclude<ZaiqaCategory, 'All'>;
  note: string;
}

export interface ZaiqaSpecial {
  name: string;
  price: number;
  description: string;
  image?: string;
}

export const ZAIQA_SPECIALS: ZaiqaSpecial[] = [
  {
    name: 'Chicken Karahi',
    price: 1450,
    description: 'Cooked fresh on high flame with vine tomatoes, crushed black pepper, ginger, and green chilies.',
    image: IMAGES.zaiqaHero,
  },
  {
    name: 'Chicken Dum Biryani',
    price: 480,
    description: 'Long-grain basmati rice layered with spiced chicken, saffron, caramelized onions, and mint.',
  },
  {
    name: 'Gulab Jamun Kulfi',
    price: 350,
    description: 'House-made pistachio malai kulfi paired with warm, saffron-syrup Gulab Jamun.',
    image: IMAGES.zaiqaDessert,
  },
  {
    name: 'Family Deal',
    price: 3999,
    description: '1 Full Chicken Karahi, 1 BBQ Platter, 2 Chicken Dum Biryani, 4 Naan, Raita, Salad & 2 Kheer.',
    image: IMAGES.zaiqaBbq,
  },
];

export const ZAIQA_MENU: ZaiqaMenuItem[] = [
  { name: 'Chicken Karahi', price: 1450, category: 'Karahi & Handi', note: 'Fresh wok-seared with tomatoes & ginger' },
  { name: 'Mutton Karahi', price: 2200, category: 'Karahi & Handi', note: 'Tender bone-in mutton, desi ghee finish' },
  { name: 'Chicken Dum Biryani', price: 480, category: 'Biryani', note: 'Aromatic basmati sealed on slow dum' },
  { name: 'Beef Biryani', price: 550, category: 'Biryani', note: 'Rich spiced beef layered with saffron rice' },
  { name: 'Chicken Tikka', price: 650, category: 'BBQ & Grill', note: 'Charcoal-grilled quarter leg or chest' },
  { name: 'Seekh Kabab', price: 750, category: 'BBQ & Grill', note: 'Hand-minced spiced skewers over live coals' },
  { name: 'Malai Boti', price: 850, category: 'BBQ & Grill', note: 'Cream, cardamom & white pepper boneless cubes' },
  { name: 'Chicken Malai Tikka', price: 700, category: 'BBQ & Grill', note: 'Velvety yogurt-marinated charcoal grill' },
  { name: 'BBQ Platter', price: 1999, category: 'BBQ & Grill', note: 'Seekh Kabab, Malai Boti, Tikka & chutney' },
  { name: 'Nihari', price: 850, category: 'Traditional & Veg', note: 'Slow-simmered overnight Lahori bone marrow gravy' },
  { name: 'Haleem', price: 450, category: 'Traditional & Veg', note: 'Shredded beef & lentils with crispy onions' },
  { name: 'Daal Fry', price: 400, category: 'Traditional & Veg', note: 'Yellow lentils tempered with cumin & garlic' },
  { name: 'Palak Paneer', price: 550, category: 'Traditional & Veg', note: 'Fresh cottage cheese simmered in spiced spinach' },
  { name: 'Mix Vegetable', price: 450, category: 'Traditional & Veg', note: 'Seasonal garden vegetables sautéed in masala' },
  { name: 'Butter Chicken', price: 950, category: 'Karahi & Handi', note: 'Charred chicken in creamy tomato makhani sauce' },
  { name: 'Chicken Handi', price: 1100, category: 'Karahi & Handi', note: 'Boneless chicken cooked in clay pot cream gravy' },
  { name: 'Roghan Josh', price: 1250, category: 'Traditional & Veg', note: 'Slow-braised Kashmiri mutton with warm spices' },
  { name: 'Naan', price: 80, category: 'Breads & Sides', note: 'Fresh clay-tandoor flatbread' },
  { name: 'Garlic Naan', price: 150, category: 'Breads & Sides', note: 'Brushed with butter, roasted garlic & coriander' },
  { name: 'Raita', price: 100, category: 'Breads & Sides', note: 'Chilled yogurt whisked with mint & roasted cumin' },
  { name: 'Salad', price: 150, category: 'Breads & Sides', note: 'Crisp cucumber, tomato, red onion & lemon' },
  { name: 'Gulab Jamun Kulfi', price: 350, category: 'Desserts', note: 'Warm Gulab Jamun served with pistachio kulfi' },
  { name: 'Kheer', price: 250, category: 'Desserts', note: 'Slow-reduced cardamom rice pudding with almonds' },
];

export const ZAIQA_REVIEWS = [
  {
    name: 'Tariq Mahmood',
    context: 'Family Dinner · Gulberg III, Lahore',
    quote:
      'The Chicken Karahi and Seekh Kabab arrived piping hot. Ordering our family table through WhatsApp took less than two minutes.',
  },
  {
    name: 'Ayesha Siddiqui',
    context: 'Weekend Takeaway · Model Town, Lahore',
    quote:
      'Finally a restaurant menu that opens cleanly on mobile without tiny PDF zooming. Their Chicken Dum Biryani and Gulab Jamun Kulfi are unmatched.',
  },
];

export interface NoorService {
  category: 'Haircut & Styling' | 'Facial & Glow' | 'Bridal Packages';
  name: string;
  duration: string;
  price: string;
  detail: string;
}

export const NOOR_SALON_SERVICES: NoorService[] = [
  {
    category: 'Haircut & Styling',
    name: 'Signature Haircut & Blowdry',
    duration: '45 mins',
    price: 'Rs. 2,500',
    detail: 'Consultation, precision layered cut, nourishing wash, and signature voluminous blowdry.',
  },
  {
    category: 'Haircut & Styling',
    name: 'Keratin Protein Smoothening',
    duration: '120 mins',
    price: 'Rs. 14,500',
    detail: 'Frizz-control shine treatment tailored for humid weather with sulfate-free aftercare.',
  },
  {
    category: 'Facial & Glow',
    name: 'Hydra-Brightening Vitamin C Facial',
    duration: '60 mins',
    price: 'Rs. 5,800',
    detail: 'Deep pore cleansing, gentle exfoliation, ultrasonic hydration, and soothing rose mask.',
  },
  {
    category: 'Facial & Glow',
    name: '24K Gold Radiance Ritual',
    duration: '75 mins',
    price: 'Rs. 7,500',
    detail: 'Pre-event glow facial designed for weddings, dholkis, and formal evening portraits.',
  },
  {
    category: 'Bridal Packages',
    name: 'Nikkah & Mehndi Soft Glam',
    duration: '150 mins',
    price: 'Rs. 28,000',
    detail: 'Dewy long-wear base, custom lash styling, fresh floral hair setting, and dupatta pinning.',
  },
  {
    category: 'Bridal Packages',
    name: 'Barat & Walima Signature Bridal',
    duration: '180 mins',
    price: 'Rs. 45,000',
    detail: 'Full couture bridal makeup, pre-bridal skin prep, jewelry setting, and touch-up kit.',
  },
];

export interface SmileCareService {
  id: string;
  title: string;
  duration: string;
  fee: string;
  summary: string;
}

export const SMILECARE_SERVICES: SmileCareService[] = [
  {
    id: 'checkup',
    title: 'Dental Checkup & Digital X-Ray',
    duration: '30 mins',
    fee: 'Rs. 1,500',
    summary: 'Complete oral health examination, digital cavity screening, and personalized care plan.',
  },
  {
    id: 'cleaning',
    title: 'Ultrasonic Scaling & Polishing',
    duration: '40 mins',
    fee: 'Rs. 4,000',
    summary: 'Gentle plaque and tartar removal followed by stain polishing for healthier gums.',
  },
  {
    id: 'whitening',
    title: 'Clinical Teeth Whitening',
    duration: '60 mins',
    fee: 'Rs. 18,000',
    summary: 'Safe enamel-friendly LED whitening session delivering visibly brighter shade in one visit.',
  },
  {
    id: 'braces',
    title: 'Braces & Clear Aligners Consult',
    duration: '45 mins',
    fee: 'Rs. 2,000',
    summary: '3D bite assessment and monthly installment plan options for metal, ceramic, or clear aligners.',
  },
];

export const WHY_CHOOSE_US = [
  {
    title: 'Built for Pakistani Mobile Networks',
    detail: 'Lightweight pages load rapidly on 3G/4G mobile data so customers never bounce before seeing your prices.',
  },
  {
    title: 'Direct WhatsApp Conversion',
    detail: 'Every button connects straight to your WhatsApp number — zero third-party app commissions or lost inquiries.',
  },
  {
    title: 'Clear Roman Urdu & English Copy',
    detail: 'Written naturally for local customers across Lahore, Karachi, Islamabad, and Rawalpindi.',
  },
  {
    title: 'Ready in Days, Not Months',
    detail: 'Share your menu, photos, or rate card on WhatsApp and review your live website within a few days.',
  },
];

export const CLIENT_TESTIMONIALS = [
  {
    name: 'Salman Qureshi',
    role: 'Owner, Spice Junction Karahi',
    city: 'Lahore',
    outcome: '+38% direct takeaway orders in 60 days',
    quote:
      'Before our website, customers kept asking for menu photos on WhatsApp every hour. Now we share one clean link and receive complete orders directly on WhatsApp.',
  },
  {
    name: 'Maham Farooq',
    role: 'Founder, Glow & Grace Salon',
    city: 'Islamabad',
    outcome: '3x faster bridal inquiry bookings',
    quote:
      'Clients love checking our facial and bridal packages clearly on their phones before messaging. It saved our front desk hours every single week.',
  },
  {
    name: 'Dr. Hamza Nadeem',
    role: 'Lead Dentist, CareFirst Dental Studio',
    city: 'Karachi',
    outcome: '24+ monthly clinic appointments via site',
    quote:
      'Patients trust a clean clinic website with treatment details and Google Maps directions. The WhatsApp appointment flow works smoothly for families.',
  },
];
