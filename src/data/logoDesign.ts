export interface LogoRouteOption {
  id: string;
  code: string;
  title: string;
  bestFor: string;
  description: string;
  bullets: string[];
}

export interface LogoPackage {
  name: string;
  price: string;
  timeline: string;
  revisions: string;
  popular?: boolean;
  features: string[];
}

export const LOGO_HERO = {
  eyebrow: "Logo Design Company in India",
  h1: "Logo design that people remember, and that means something to you",
  subline:
    "As a dedicated logo design company in India with our studio in Ahmedabad, we take you from finding the name to a full brand book. Choose how we create it: astrology-guided, redesigned from a reference, or built from your own idea.",
  primaryCta: "Book a free 20-minute logo consultation",
  secondaryCta: "WhatsApp us",
  priceBadge: "Starting from ₹12,000 • 7–14 days delivery",
  ratingText: "★ 4.9 Google | 60+ logos delivered | Ahmedabad & London",
};

export const LOGO_TRUST_STATS = [
  { value: "4.9★", label: "Google Rating" },
  { value: "60+", label: "Logos Delivered" },
  { value: "8+", label: "Years in Business" },
  { value: "15+", label: "Industries Served" },
];

export const LOGO_TRUST_CLIENTS = [
  { name: "Dishant Ayurvedic", logo: "/assets/logo/dishant.webp" },
  { name: "Hevert", logo: "/assets/logo/hevert.webp" },
  { name: "Dr. Reckeweg & Co.", logo: "/assets/logo/reckeweg-india.webp" },
  { name: "Setu Child Development", logo: "/assets/logo/setucdc.webp" },
  { name: "HCCT", logo: "/assets/logo/hcct.webp" },
  { name: "Mandap Ethnics", logo: "/assets/logo/mandapethnics.webp" },
  { name: "WellScience", logo: "/assets/logo/wellscience.webp" },
  { name: "Felke Remedies", logo: "/assets/logo/felkeremedies.webp" },
];

export const LOGO_PAIN_POINTS = [
  {
    title: "Your current logo looks dated or like a template",
    detail:
      "Generic icons make serious businesses look interchangeable instead of memorable.",
  },
  {
    title: "It doesn't work small (favicon, WhatsApp DP) or in one colour",
    detail:
      "Complex gradients and thin lines break down on packaging stamps, favicons, and mobile avatars.",
  },
  {
    title: "You don't have a name or tagline yet",
    detail:
      "Starting from scratch feels overwhelming without a structured naming and positioning partner.",
  },
  {
    title: "Designers keep sending options that don't feel like you",
    detail:
      "Many founders reach our logo design agency in Ahmedabad after endless revisions that still miss the mark.",
  },
];

export const LOGO_INCLUDED_ITEMS = [
  {
    title: "Brand name finding",
    description:
      "Shortlisted, memorable brand names checked for meaning, pronunciation, and domain/availability fit.",
  },
  {
    title: "Tagline writing",
    description:
      "Crisp, memorable positioning lines that tell customers what you stand for in seconds.",
  },
  {
    title: "Logo types: wordmark, monogram, emblem",
    description:
      "We map whether your brand needs a wordmark, monogram, symbol, emblem, or combination mark.",
  },
  {
    title: "Logo sketching",
    description:
      "Original hand-drawn pencil concepts before anything touches software—never stock templates.",
  },
  {
    title: "Digital logo design",
    description:
      "Precision vector construction tested on real packaging, signage, and digital mockups.",
  },
  {
    title: "Brand font selection",
    description:
      "Paired display and body typography selected for print clarity and fast web readability.",
  },
  {
    title: "Brand colour palette",
    description:
      "Primary, secondary, and neutral colour codes (HEX, RGB, CMYK, Pantone) that hold across screens and print.",
  },
  {
    title: "Brand book and mood board",
    description:
      "Clear usage rules, spacing, do's & don'ts, plus all source files: AI, PDF, SVG, PNG, and JPG.",
  },
];

export const LOGO_ROUTES: LogoRouteOption[] = [
  {
    id: "Astrology-based logo",
    code: "Route A",
    title: "Astrology-based logo",
    bestFor: "New founders & auspicious launches",
    description:
      "Birth and business details studied with our astrology partner; lucky letters, numbers, colours and shapes built into the name spelling and logo.",
    bullets: [
      "Numerology & astrology alignment with our specialist partner",
      "Auspicious colour, shape & letterform direction",
      "Name spelling refinement + complete vector brand mark",
    ],
  },
  {
    id: "Reference-based redesign",
    code: "Route B",
    title: "Reference-based redesign",
    bestFor: "Growing brands outgrowing old visuals",
    description:
      "You share your current logo or styles you like; we keep what people recognise and modernise the rest.",
    bullets: [
      "Retains brand equity your existing customers already trust",
      "Fixes scalability for favicons, WhatsApp DP & packaging",
      "Clean, contemporary typography & balanced proportions",
    ],
  },
  {
    id: "Your vision, our craft",
    code: "Route C",
    title: "Your vision, our craft",
    bestFor: "Founders with a clear story or symbol",
    description:
      "You tell us the story or symbol you have in mind; we sketch it in several directions and refine it with you.",
    bullets: [
      "Multiple hand-sketched explorations of your core concept",
      "Collaborative refinement rounds until every curve feels right",
      "Tested across real-world mockups before final sign-off",
    ],
  },
];

export const LOGO_PROCESS_STEPS = [
  { step: "01", title: "Name finding", time: "Day 1–2", detail: "Shortlist & align on a brand name with story and recall." },
  { step: "02", title: "Tagline", time: "Day 2–3", detail: "Craft a crisp tagline that captures your promise." },
  { step: "03", title: "Defining logo types needed", time: "Day 3–4", detail: "Select wordmark, monogram, emblem, or combination." },
  { step: "04", title: "Sketching", time: "Day 4–6", detail: "Hand-drawn pencil explorations—zero stock templates." },
  { step: "05", title: "Digital output", time: "Day 6–9", detail: "Vectorize winning concepts and test on real mockups." },
  { step: "06", title: "Font finalisation", time: "Day 9–11", detail: "Lock custom or licensed brand typography pairings." },
  { step: "07", title: "Colour combinations", time: "Day 11–12", detail: "Define HEX, RGB & CMYK palettes with contrast checks." },
  { step: "08", title: "Brand book & mood board", time: "Day 12–14", detail: "Deliver guidelines and AI, PDF, SVG, PNG & JPG files." },
];

export const LOGO_PORTFOLIO = [
  { title: "House of Pushpam", industry: "Luxury Jewellery • Brand Identity", image: "/assets/pushpam.webp", href: "/work/house-of-pushpam" },
  { title: "WellScience", industry: "Healthcare & Ayurveda • Identity & Web", image: "/assets/wellscience.webp", href: "/work/wellscience" },
  { title: "Felke Remedies", industry: "Pharma & Healthcare • Brand & Packaging", image: "/assets/felke.webp", href: "/work/felke-remedies" },
  { title: "Wand Fragrance", industry: "D2C Luxury • Identity & Packaging", image: "/assets/wand.webp", href: "/work" },
  { title: "PM Aura Jewels", industry: "Jewellery • Monogram & Storefront", image: "/assets/pmaurajewels.webp", href: "/work" },
  { title: "Gut Too Good", industry: "D2C Food & Health • Brand Identity", image: "/assets/guttoogood.webp", href: "/work" },
];

export const LOGO_PACKAGES: LogoPackage[] = [
  {
    name: "Logo Only",
    price: "Starting from ₹12,000",
    timeline: "7–10 working days",
    revisions: "2 concepts • 2 revision rounds",
    features: [
      "Primary logo + black & white versions",
      "Hand-sketched to vector finish",
      "Favicon & social media DP exports",
      "All source files: AI, PDF, SVG, PNG, JPG",
    ],
  },
  {
    name: "Logo + Brand Kit",
    price: "Starting from ₹24,000",
    timeline: "10–14 working days",
    revisions: "3 concepts • 3 revision rounds",
    popular: true,
    features: [
      "Everything in Logo Only",
      "Tagline writing & logo-type mapping",
      "Brand colour palette (HEX, RGB, CMYK)",
      "Brand font selection & pairing",
      "Business card & letterhead stationery",
      "Real-world brand mockups",
    ],
  },
  {
    name: "Full Brand Book",
    price: "Starting from ₹45,000",
    timeline: "14–21 working days",
    revisions: "4 concepts • Unlimited refinements",
    features: [
      "Everything in Logo + Brand Kit",
      "Brand name finding + Astrology-guided option",
      "Complete Brand Book & Mood Board",
      "Logo clear-space, grid & misuse rules",
      "Packaging / social visual direction",
      "Dedicated creative director support",
    ],
  },
];

export const LOGO_INDUSTRIES = [
  { name: "D2C Brands", href: "/work?industry=d2c-ecommerce", count: "18+ brands" },
  { name: "Healthcare & Ayurveda", href: "/work?industry=healthcare-ayurveda", count: "14+ brands" },
  { name: "Clinics", href: "/work?industry=clinics", count: "8+ clinics" },
  { name: "Restaurants & Cafes", href: "/work", count: "6+ hospitality" },
  { name: "Startups", href: "/work", count: "12+ launches" },
  { name: "Real Estate", href: "/work", count: "5+ developers" },
];

export const LOGO_WHY_WHITE_INK = [
  {
    title: "Three ways to create, including astrology-guided",
    detail: "Choose astrology-aligned, reference redesign, or story-first sketching—unique in India.",
  },
  {
    title: "Sketch-first process, not template tweaking",
    detail: "Every mark begins on paper with custom geometry before digital vector refinement.",
  },
  {
    title: "Brand book included, so your team uses the logo correctly",
    detail: "Exact colours, fonts, and spacing rules keep your identity consistent everywhere.",
  },
  {
    title: "Same team can take it into packaging, website and social",
    detail: "From our Ahmedabad & London studios, your logo flows seamlessly into print, web, and ads.",
  },
];

export const LOGO_FAQS = [
  {
    question: "How much does logo design cost in India?",
    answer:
      "Our logo design packages start from ₹12,000 for a Logo Only package and go up to ₹45,000+ for a complete Brand Book with naming, stationery, and guidelines. You receive a clear, fixed quote before we begin.",
  },
  {
    question: "How long does logo design take?",
    answer:
      "Most logo projects take 7 to 14 working days from the initial brief to final file delivery. Full brand books with naming and astrology consultation typically take 14 to 21 working days.",
  },
  {
    question: "What is an astrology-based logo and how does it work?",
    answer:
      "Our astrology partner studies your birth and business details and recommends auspicious letters, numbers, colours, and geometric shapes. Our designers then craft a modern, memorable logo within those guidelines.",
  },
  {
    question: "How many concepts and revisions do I get?",
    answer:
      "Depending on your package, you receive 2 to 4 original concepts in the first presentation and 2 to 3 structured rounds of revisions (or unlimited refinements in the Full Brand Book tier).",
  },
  {
    question: "Which files will I receive?",
    answer:
      "You receive every production-ready format: AI, PDF, SVG, PNG (transparent), and JPG, in full colour, black, white, and social media / favicon crops.",
  },
  {
    question: "Can you help with trademark registration?",
    answer:
      "We prepare trademark-ready vector artwork and clean monochrome logo sheets required for filing, and can connect you with our legal partners if you need end-to-end trademark registration.",
  },
];

export const LOGO_RELATED_SERVICES = [
  {
    name: "Brand Development",
    anchorText: "branding agency",
    href: "/services/brand-development",
    description: "Positioning, brand voice, messaging hierarchy, and complete visual systems.",
  },
  {
    name: "Package Designing",
    anchorText: "packaging design company",
    href: "/services/packaging-design",
    description: "Print-ready boxes, labels, pouches, and shelf-ready D2C packaging.",
  },
  {
    name: "Stationery Designing",
    anchorText: "stationery design services",
    href: "/services/stationery-design",
    description: "Business cards, letterheads, envelopes, folders, and corporate collateral.",
  },
];
