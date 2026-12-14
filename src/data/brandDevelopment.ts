export interface BrandStageOption {
  id: string;
  code: string;
  title: string;
  bestFor: string;
  description: string;
  bullets: string[];
}

export interface BrandPackage {
  name: string;
  price: string;
  timeline: string;
  scope: string;
  popular?: boolean;
  features: string[];
}

export const BRAND_DEV_HERO = {
  eyebrow: "Branding Agency in India",
  h1: "Build a brand that looks, sounds and sells like one",
  subline:
    "As a strategy-first branding agency in India operating from our Ahmedabad and London studios, we deliver strategy, identity, and launch for new brands and brands ready to grow up—one team from the first workshop to the launch kit.",
  primaryCta: "Book a free brand discovery call",
  secondaryCta: "WhatsApp us",
  priceBadge: "Starting from ₹35,000 • 3–6 weeks delivery",
  ratingText: "★ 4.9 Google | 40+ brands built | Ahmedabad & London",
};

export const BRAND_DEV_TRUST_STATS = [
  { value: "4.9★", label: "Google Rating" },
  { value: "40+", label: "Brands Built" },
  { value: "15+", label: "Categories Served" },
  { value: "8+", label: "Years in Business" },
];

export const BRAND_DEV_TRUST_CLIENTS = [
  { name: "WellScience", logo: "/assets/logo/wellscience.webp" },
  { name: "Dishant Ayurvedic", logo: "/assets/logo/dishant.webp" },
  { name: "Felke Remedies", logo: "/assets/logo/felkeremedies.webp" },
  { name: "Hevert", logo: "/assets/logo/hevert.webp" },
  { name: "Dr. Reckeweg & Co.", logo: "/assets/logo/reckeweg-india.webp" },
  { name: "Setu Child Development", logo: "/assets/logo/setucdc.webp" },
  { name: "Mandap Ethnics", logo: "/assets/logo/mandapethnics.webp" },
  { name: "Gut Too Good", logo: "/assets/logo/guttoogood.webp" },
];

export const BRAND_DEV_PAIN_POINTS = [
  {
    title: "People can't tell what makes you different",
    detail:
      "Without clear positioning, customers compare you on price alone instead of brand value.",
  },
  {
    title: "Your website, packaging and social all look like different companies",
    detail:
      "Disjointed vendors create fragmented visuals that erode trust before a buyer ever enquires.",
  },
  {
    title: "You're launching and don't know where to start",
    detail:
      "Naming, positioning, identity, and launch assets feel chaotic without one accountable brand strategy agency.",
  },
  {
    title: "You've grown but the brand still feels like a startup",
    detail:
      "Your product and revenue have matured, but your visual identity hasn't caught up yet.",
  },
];

export const BRAND_DEV_INCLUDED_ITEMS = [
  {
    title: "Brand discovery workshop",
    description:
      "Deep-dive stakeholder session to align on vision, category gaps, customer psychology, and business goals.",
  },
  {
    title: "Market and audience research",
    description:
      "Competitor mapping, buyer persona profiling, and whitespace opportunities across India and UK markets.",
  },
  {
    title: "Brand positioning and strategy",
    description:
      "Core value proposition, brand archetype, differentiation pillars, and category narrative.",
  },
  {
    title: "Brand voice and messaging",
    description:
      "Taglines, brand story, tone-of-voice rules, and key messaging for ads, packaging, and web.",
  },
  {
    title: "Visual identity design",
    description:
      "Logo suite, typography system, colour palette, iconography, patterns, and packaging/social templates.",
  },
  {
    title: "Brand guidelines",
    description:
      "A comprehensive Brand Book + launch kit so every designer, printer, and marketer stays 100% consistent.",
  },
];

export const BRAND_STAGE_OPTIONS: BrandStageOption[] = [
  {
    id: "New brand launch",
    code: "Stage 01",
    title: "New brand",
    bestFor: "Founders launching from scratch",
    description:
      "From blank slate to market-ready: naming, strategy, visual identity, and launch kit built under one roof.",
    bullets: [
      "Brand naming, tagline & market positioning",
      "Complete visual identity & logo suite",
      "Launch templates for packaging, social & website",
    ],
  },
  {
    id: "Rebrand / Refresh",
    code: "Stage 02",
    title: "Rebrand",
    bestFor: "Established brands ready to scale",
    description:
      "Audit what works, keep the customer recognition you've earned, fix the rest, and roll out without losing customers.",
    bullets: [
      "Full brand & competitor perception audit",
      "Modernised identity preserving core brand equity",
      "Phased rollout across packaging, web & campaigns",
    ],
  },
];

export const BRAND_PROCESS_STEPS = [
  { step: "01", title: "Discovery workshop", time: "Week 1", detail: "Align on founder vision, audience, and business goals." },
  { step: "02", title: "Market & audience research", time: "Week 1–2", detail: "Audit competitors and identify clear category whitespace." },
  { step: "03", title: "Brand strategy", time: "Week 2", detail: "Lock positioning, differentiators, and brand architecture." },
  { step: "04", title: "Voice & messaging", time: "Week 3", detail: "Define brand story, tagline, and tone across touchpoints." },
  { step: "05", title: "Identity system", time: "Week 3–4", detail: "Craft logo suite, typography, colours, and visual language." },
  { step: "06", title: "Guidelines & launch", time: "Week 5", detail: "Deliver brand book and ready-to-use launch templates." },
  { step: "07", title: "Ongoing brand care", time: "Post-launch", detail: "Support rollout into packaging, website, shoots, and ads." },
];

export const BRAND_PORTFOLIO = [
  { title: "House of Pushpam", industry: "Luxury Jewellery • Full Brand & Web", image: "/assets/pushpam.webp", href: "/work/house-of-pushpam" },
  { title: "WellScience", industry: "Healthcare & Ayurveda • Brand & Storefront", image: "/assets/wellscience.webp", href: "/work/wellscience" },
  { title: "Felke Remedies", industry: "Pharma & Healthcare • Brand & Packaging", image: "/assets/felke.webp", href: "/work/felke-remedies" },
  { title: "Wand Fragrance", industry: "D2C Luxury • Strategy & Packaging", image: "/assets/wand.webp", href: "/work" },
  { title: "PM Aura Jewels", industry: "Jewellery • Identity & E-commerce", image: "/assets/pmaurajewels.webp", href: "/work" },
  { title: "Sealwell Packaging", industry: "Industrial B2B • Rebrand & Web", image: "/assets/sealwell.webp", href: "/work" },
];

export const BRAND_PACKAGES: BrandPackage[] = [
  {
    name: "Brand Starter",
    price: "Starting from ₹35,000",
    timeline: "3–4 weeks",
    scope: "Strategy + Core Identity",
    features: [
      "Discovery workshop & competitor scan",
      "Positioning statement & brand voice guide",
      "Logo suite, colour palette & typography",
      "Essential brand guidelines PDF",
      "Social media & stationery starter kit",
    ],
  },
  {
    name: "Brand Builder",
    price: "Starting from ₹65,000",
    timeline: "4–6 weeks",
    scope: "Full Strategy + Identity + Launch Kit",
    popular: true,
    features: [
      "Everything in Brand Starter",
      "Deep market & audience research",
      "Naming, tagline & key messaging playbook",
      "Comprehensive Brand Book & Mood Board",
      "Packaging / website UI direction mockups",
      "Launch campaign & social templates",
    ],
  },
  {
    name: "Rebrand",
    price: "Starting from ₹85,000",
    timeline: "5–8 weeks",
    scope: "Audit + Repositioning + Rollout",
    features: [
      "Full brand, digital & packaging audit",
      "Brand architecture & repositioning strategy",
      "Refreshed or overhauled visual identity",
      "Multi-SKU packaging & web transition system",
      "Internal team handover & rollout roadmap",
      "Dedicated creative + strategy leads",
    ],
  },
];

export const BRAND_INDUSTRIES = [
  { name: "D2C Brands", href: "/work?industry=d2c-ecommerce", count: "18+ brands" },
  { name: "Healthcare & Pharma", href: "/work?industry=healthcare-ayurveda", count: "14+ brands" },
  { name: "FMCG", href: "/work?industry=fmcg", count: "9+ brands" },
  { name: "Hospitality", href: "/work", count: "6+ brands" },
  { name: "Education", href: "/work", count: "5+ brands" },
  { name: "Real Estate", href: "/work", count: "5+ brands" },
];

export const BRAND_WHY_WHITE_INK = [
  {
    title: "Strategy before design",
    detail: "We never jump straight into visuals—positioning and audience clarity come first.",
  },
  {
    title: "Branding, marketing, web and print under one roof",
    detail: "From our Ahmedabad & London studios, your brand flows directly into packaging, websites, and ads.",
  },
  {
    title: "Clear deliverables and timelines up front",
    detail: "Milestone-driven weekly reviews with fixed scope and zero surprise fees.",
  },
  {
    title: "We stay on after launch",
    detail: "Our design, tech, and performance marketing teams help you scale post-launch.",
  },
];

export const BRAND_FAQS = [
  {
    question: "What does a branding agency do?",
    answer:
      "A branding agency defines how your business is positioned, named, spoken about, and visually seen. At White Ink, we combine market research, brand strategy, messaging, visual identity, and launch assets so every customer touchpoint feels unified.",
  },
  {
    question: "What is the difference between a logo and a brand?",
    answer:
      "A logo is one visual mark. A brand covers your positioning, voice, visual system, packaging, website experience, and how customers feel when they interact with you.",
  },
  {
    question: "How long does brand development take?",
    answer:
      "Typically 3 to 6 weeks depending on research depth and the number of launch touchpoints. Full rebrands with multi-SKU rollouts take 5 to 8 weeks.",
  },
  {
    question: "Rebrand or refresh: which do I need?",
    answer:
      "If customers already recognise and trust your name, a visual refresh often works best while keeping your equity. If your audience, pricing tier, or business model has shifted, a deeper rebrand is recommended—we advise clearly after our initial audit.",
  },
  {
    question: "What do I get at the end?",
    answer:
      "You receive a brand strategy document, complete visual identity system (all vector and web files), comprehensive brand guidelines, and ready-to-use launch templates. Our marketing, social, web, and events teams can also roll it out for you.",
  },
  {
    question: "How much does branding cost in India?",
    answer:
      "Our Brand Development packages start from ₹35,000 for Brand Starter, ₹65,000 for Brand Builder, and ₹85,000+ for full Rebrands. We confirm a fixed quote right after your free discovery call.",
  },
];

export const BRAND_RELATED_SERVICES = [
  {
    name: "Logo & Brand Identity",
    anchorText: "logo design company",
    href: "/services/logo-design",
    description: "Astrology-guided, reference redesign, or story-first logo marks and brand books.",
  },
  {
    name: "Brand Marketing",
    anchorText: "brand marketing agency",
    href: "/services/brand-marketing",
    description: "Launch campaigns, brand storytelling, and multi-channel awareness.",
  },
  {
    name: "Website Design",
    anchorText: "website design company",
    href: "/services/website-design",
    description: "High-converting custom websites and D2C storefronts built to match your brand.",
  },
];
