export const OWNER = {
  name: 'Eklavya Choudhary',
  shortName: 'Eklavya',
  role: 'Independent Developer & Web Builder',
  location: 'India',
  whatsappNumber: '8603967059',
  whatsappInternational: '918603967059',
  upiId: '9931466948@ybl',
  upiPayeeName: 'Eklavya Choudhary',
  youtubeLabel: '@eklavya choudhary',
  youtubeHandle: '@eklavyachoudhary',
  youtubeUrl: 'https://www.youtube.com/@eklavyachoudhary',
  chessComUsername: 'eklavyachoudhary',
  chessComUrl: 'https://www.chess.com/member/eklavyachoudhary',
  lichessUsername: 'eklavyachoudhary',
  lichessUrl: 'https://lichess.org/@/eklavyachoudhary',
  priceMin: 2000,
  priceMax: 10000,
} as const;

export type TabId = 'overview' | 'projects' | 'services' | 'connect' | 'mission';

export type ProjectCategory = 'all' | 'chess' | 'commerce' | 'demos';

export interface ProjectItem {
  id: string;
  title: string;
  domain: string;
  url: string;
  category: Exclude<ProjectCategory, 'all'>;
  categoryLabel: string;
  year: string;
  kind: 'Live Platform' | 'Service Concept';
  shortSummary: string;
  description: string;
  features: string[];
  stack: string[];
  image: string;
  imageAlt: string;
  featuredWide?: boolean;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'yuktichess',
    title: 'YuktiChess',
    domain: 'yuktichess.pages.dev',
    url: 'https://yuktichess.pages.dev',
    category: 'chess',
    categoryLabel: 'Chess Platform',
    year: 'Live',
    kind: 'Live Platform',
    shortSummary:
      'Interactive chess platform built for learning, tactical play, and sharp browser performance.',
    description:
      'YuktiChess is my flagship web project dedicated to making chess accessible, fast, and enjoyable in any browser. Designed with clean board ergonomics and zero unnecessary clutter, it brings focused play and chess learning together for students and enthusiasts.',
    features: [
      'Fast browser-first board experience hosted on Cloudflare Pages',
      'Clean, distraction-free layout tailored for desktop and mobile play',
      'Built for continuous upgrades funded by community support',
    ],
    stack: ['Web App', 'Interactive UI', 'Cloudflare Pages'],
    image: '/src/assets/images/project_yuktichess_1798088696509.jpg',
    imageAlt: 'Minimalist obsidian and pale stone tournament chessboard representing YuktiChess',
    featuredWide: true,
  },
  {
    id: 'krishnacommerce',
    title: 'Krishna Commerce',
    domain: 'krishnacommerce.in',
    url: 'https://krishnacommerce.in',
    category: 'commerce',
    categoryLabel: 'Education & Commerce',
    year: 'Live',
    kind: 'Live Platform',
    shortSummary:
      'Dedicated digital home for commerce education, resources, and direct student outreach.',
    description:
      'Krishna Commerce brings structured academic content and institute credibility online with a crisp, mobile-ready interface. Built to load quickly on everyday mobile connections so students and parents can find essential information effortlessly.',
    features: [
      'Structured course and institute showcase optimized for clarity',
      'Mobile-first navigation built for students across India',
      'Custom domain deployment with direct inquiry flow',
    ],
    stack: ['Custom Domain', 'Responsive Web', 'Fast Loading'],
    image: '/src/assets/images/project_krishnacommerce_1798088699582.jpg',
    imageAlt: 'Minimalist laptop and hardcover notebooks on pale travertine desk representing Krishna Commerce',
  },
  {
    id: 'animated-showcase',
    title: 'Custom Animated Sites',
    domain: 'Starting at ₹2,000',
    url: '#services',
    category: 'demos',
    categoryLabel: 'Motion Showcase',
    year: 'Service Demo',
    kind: 'Service Concept',
    shortSummary:
      'Smooth scroll reveals, interactive tabs, and modern transitions tailored for creators and brands.',
    description:
      'Need a portfolio, coaching page, business site, or product launch showcase that feels alive? I craft custom animated websites with GPU-smooth transitions, clean typography, and direct WhatsApp booking — starting at just ₹2,000.',
    features: [
      'Tasteful compositor-only animations that stay fast on phones',
      'Direct WhatsApp lead & booking buttons pre-filled for buyers',
      'Clean responsive layout from 390px mobile to wide desktop',
    ],
    stack: ['React', 'Tailwind CSS', 'Motion Craft'],
    image: '/src/assets/images/project_motion_studio_1798088700108.jpg',
    imageAlt: 'Optical glass blocks and prism refracting cobalt blue light on matte paper',
  },
];

export interface WebsiteTypeOption {
  id: string;
  label: string;
  basePrice: number;
  baseDays: number;
  description: string;
}

export interface AnimationTierOption {
  id: string;
  label: string;
  addPrice: number;
  addDays: number;
  description: string;
}

export interface AddOnOption {
  id: string;
  label: string;
  addPrice: number;
  addDays: number;
}

export const WEBSITE_TYPES: WebsiteTypeOption[] = [
  {
    id: 'landing',
    label: 'Landing Page',
    basePrice: 2000,
    baseDays: 2,
    description: 'Single high-impact page for a creator, event, or local service.',
  },
  {
    id: 'portfolio',
    label: 'Portfolio / Creator',
    basePrice: 2800,
    baseDays: 3,
    description: 'Personal showcase with projects, social links, and contact flow.',
  },
  {
    id: 'business',
    label: 'Business / Coaching',
    basePrice: 4000,
    baseDays: 4,
    description: 'Multi-section site for shops, classes, institutes, or agencies.',
  },
  {
    id: 'ecommerce',
    label: 'Store / E-Commerce',
    basePrice: 6000,
    baseDays: 7,
    description: 'Product catalog with cart summary and instant WhatsApp ordering.',
  },
  {
    id: 'webapp',
    label: 'Interactive Web App',
    basePrice: 7200,
    baseDays: 9,
    description: 'Custom tools, dashboards, quiz portals, or game-style web apps.',
  },
];

export const ANIMATION_TIERS: AnimationTierOption[] = [
  {
    id: 'clean',
    label: 'Clean & Snappy',
    addPrice: 0,
    addDays: 0,
    description: 'Subtle hover states, crisp tab switches, and fast page load.',
  },
  {
    id: 'scroll',
    label: 'Scroll & Stagger',
    addPrice: 900,
    addDays: 1,
    description: 'Smooth entrance choreography, reveal grids, and interactive cards.',
  },
  {
    id: 'cinematic',
    label: 'Full Animated Showcase',
    addPrice: 1800,
    addDays: 2,
    description: 'Marquee dividers, kinetic headlines, interactive previews, and rich polish.',
  },
];

export const ADD_ONS: AddOnOption[] = [
  { id: 'whatsapp', label: 'Pre-filled WhatsApp Order Flow', addPrice: 400, addDays: 0 },
  { id: 'domain', label: 'Custom Domain & Hosting Setup', addPrice: 600, addDays: 1 },
  { id: 'upi', label: 'UPI Donation / Payment Section', addPrice: 500, addDays: 0 },
  { id: 'extra-pages', label: 'Extra Custom Sections / Pages', addPrice: 900, addDays: 1 },
];

export const PRICING_TIERS = [
  {
    name: 'Starter Site',
    range: '₹2,000 – ₹3,500',
    delivery: '2–4 days',
    summary: 'Ideal for students, personal portfolios, YouTubers, and small local businesses.',
    items: [
      'Responsive single or 3-section website',
      'Clean hover & entrance animations',
      'Direct WhatsApp & social media links',
      'Mobile-ready layout & fast launch',
    ],
  },
  {
    name: 'Animated Pro',
    range: '₹4,500 – ₹6,500',
    delivery: '4–7 days',
    summary: 'Designed for coaching centers, growing brands, creators, and online catalogs.',
    items: [
      'Custom animated sections & interactive tabs',
      'Project / product gallery with detail modals',
      'Pre-filled WhatsApp inquiry & booking flow',
      'Free deployment help on Pages / custom domain',
    ],
    highlighted: true,
  },
  {
    name: 'Full Web App',
    range: '₹7,500 – ₹10,000',
    delivery: '7–12 days',
    summary: 'Tailored interactive web apps, stores, portals, and game-like experiences.',
    items: [
      'Interactive calculators, estimators, or boards',
      'UPI payment / QR integration if needed',
      'Rich motion choreography across every screen',
      'Hands-on launch support via WhatsApp',
    ],
  },
];

export const DONATION_AMOUNTS = [51, 101, 251, 501, 1001] as const;

export const MISSION_PILLARS = [
  {
    index: '01',
    title: 'Keep YuktiChess Free & Fast',
    description:
      'Support ongoing hosting, domain renewals, and new learning features so chess players of every background can practice without paywalls.',
  },
  {
    index: '02',
    title: 'Build Accessible Student Tools',
    description:
      'Help fund educational web platforms like Krishna Commerce and lightweight browser apps tailored for everyday mobile devices.',
  },
  {
    index: '03',
    title: 'Share Tutorials & Open Guides',
    description:
      'Back new YouTube walkthroughs, coding tips, and chess breakdowns on @eklavya choudhary so more learners can build independently.',
  },
];

export const MARQUEE_ITEMS = [
  'YuktiChess · yuktichess.pages.dev',
  'Krishna Commerce · krishnacommerce.in',
  'Animated Websites · ₹2,000 to ₹10,000',
  'WhatsApp · +91 86039 67059',
  'Support via UPI · 9931466948@ybl',
  'YouTube · @eklavya choudhary',
];
