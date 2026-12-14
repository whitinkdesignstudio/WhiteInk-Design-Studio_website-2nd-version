export interface ServiceLink {
  name: string;
  href: string;
  anchorText: string;
}

export interface ServiceGroup {
  id: string;
  title: string;
  tagline: string;
  ctaLabel: string;
  ctaHref: string;
  services: ServiceLink[];
}

export interface StatItem {
  value: number;
  suffix: string;
  label: string;
  sublabel: string;
}

export interface CaseStudy {
  slug: string;
  client: string;
  industry: string;
  services: string[];
  result: string;
  summary: string;
  image: string;
  href: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
  image: string;
}

export interface IndustryItem {
  name: string;
  slug: string;
  count: string;
  highlight: string;
}

export interface ReviewItem {
  quote: string;
  name: string;
  role: string;
  company: string;
  service: string;
  rating: number;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const SITE_META = {
  title: "White Ink | Branding & Digital Marketing Agency, Ahmedabad",
  description:
    "Branding, digital marketing, packaging, websites, apps and production for D2C and healthcare brands. Studios in Ahmedabad and London. Let's ink it!",
  url: "https://whiteinkdesignstudio.com",
  email: "connect@whiteinkdesignstudio.com",
  indiaPhone: "+91-8160511477",
  indiaPhoneRaw: "918160511477",
  ukPhone: "+44-7393071302",
  ukPhoneRaw: "447393071302",
  googleRating: "4.9",
  reviewCount: "48",
};

export const HERO_DATA = {
  seoH1: "Branding & Digital Marketing Agency in Ahmedabad",
  displayHeadline: "WE CREATE SCROLL-STOPPING MAGIC",
  subline:
    "Branding, digital marketing, design, technology and production for D2C and healthcare brands in India and the UK.",
  primaryCta: "LET'S INK IT!",
  secondaryCta: "WhatsApp us",
  ratingBadge: "★ 4.9 Google  |  40+ brands",
  archMockups: [
    {
      title: "WellScience",
      category: "Healthcare & Wellness",
      image: "/assets/wellscience.webp",
    },
    {
      title: "House of Pushpam",
      category: "Luxury Jewellery",
      image: "/assets/pushpam.webp",
    },
    {
      title: "Wand Fragrance",
      category: "D2C Luxury",
      image: "/assets/wand.webp",
    },
    {
      title: "PM Aura Jewels",
      category: "Jewellery & E-commerce",
      image: "/assets/pmaurajewels.webp",
    },
    {
      title: "Gut Too Good",
      category: "D2C Food & Health",
      image: "/assets/guttoogood.webp",
    },
  ],
};

export const CLIENT_LOGOS = [
  { name: "Dishant Ayurvedic", logo: "/assets/logo/dishant.webp" },
  { name: "HCCT", logo: "/assets/logo/hcct.webp" },
  { name: "Hevert", logo: "/assets/logo/hevert.webp" },
  { name: "Dr. Reckeweg & Co.", logo: "/assets/logo/reckeweg-india.webp" },
  { name: "Setu Child Development", logo: "/assets/logo/setucdc.webp" },
  { name: "Mandap Ethnics", logo: "/assets/logo/mandapethnics.webp" },
  { name: "WellScience", logo: "/assets/logo/wellscience.webp" },
  { name: "Felke Remedies", logo: "/assets/logo/felkeremedies.webp" },
  { name: "Gut Too Good", logo: "/assets/logo/guttoogood.webp" },
  { name: "Zydus", logo: "/assets/logo/zydus.webp" },
];

export const SERVICE_GROUPS: ServiceGroup[] = [
  {
    id: "brand",
    title: "Brand",
    tagline: "Distinctive identities, positioning, and reputation built to last.",
    ctaLabel: "Explore branding",
    ctaHref: "/services/brand-development",
    services: [
      {
        name: "Logo & Brand Identity",
        href: "/services/logo-design",
        anchorText: "logo design company",
      },
      {
        name: "Brand Development",
        href: "/services/brand-development",
        anchorText: "branding agency",
      },
      {
        name: "Brand Marketing",
        href: "/services/brand-marketing",
        anchorText: "brand marketing agency",
      },
      {
        name: "Reputation Management",
        href: "/services/online-reputation-management",
        anchorText: "online reputation management company",
      },
    ],
  },
  {
    id: "digital-marketing",
    title: "Digital Marketing",
    tagline: "Measurable growth across paid ads, organic search, and social media.",
    ctaLabel: "Explore marketing",
    ctaHref: "/services/performance-marketing",
    services: [
      {
        name: "Performance Marketing",
        href: "/services/performance-marketing",
        anchorText: "performance marketing agency",
      },
      {
        name: "Social Media Marketing",
        href: "/services/social-media-marketing",
        anchorText: "social media marketing agency",
      },
      {
        name: "SEO",
        href: "/services/seo-services",
        anchorText: "SEO company",
      },
    ],
  },
  {
    id: "design-print",
    title: "Design & Print",
    tagline: "Shelf-ready packaging, corporate stationery, and checked-to-doorstep print.",
    ctaLabel: "Explore design & print",
    ctaHref: "/services/packaging-design",
    services: [
      {
        name: "Package Designing",
        href: "/services/packaging-design",
        anchorText: "packaging design agency",
      },
      {
        name: "Stationery Designing",
        href: "/services/stationery-design",
        anchorText: "stationery design company",
      },
      {
        name: "Printing",
        href: "/services/printing-services",
        anchorText: "printing services company",
      },
    ],
  },
  {
    id: "technology",
    title: "Technology",
    tagline: "Fast websites, mobile apps, UI/UX systems, B2B portals, and custom CRMs.",
    ctaLabel: "Explore technology",
    ctaHref: "/services/website-design",
    services: [
      {
        name: "Website Design",
        href: "/services/website-design",
        anchorText: "website design company",
      },
      {
        name: "Application Development",
        href: "/services/app-development",
        anchorText: "app development company",
      },
      {
        name: "UI/UX Design",
        href: "/services/ui-ux-design",
        anchorText: "UI UX design agency",
      },
      {
        name: "Customised Portals",
        href: "/services/custom-portal-development",
        anchorText: "web portal development company",
      },
      {
        name: "CRM",
        href: "/services/crm-development",
        anchorText: "CRM development company",
      },
    ],
  },
  {
    id: "production",
    title: "Production",
    tagline: "Studio photoshoots, marketplace product shoots, and brand films.",
    ctaLabel: "Explore production",
    ctaHref: "/services/video-production",
    services: [
      {
        name: "Photoshoot",
        href: "/services/photoshoot",
        anchorText: "corporate photoshoot studio",
      },
      {
        name: "Product Shoot",
        href: "/services/product-photography",
        anchorText: "product photography studio",
      },
      {
        name: "Video Production",
        href: "/services/video-production",
        anchorText: "video production company",
      },
    ],
  },
  {
    id: "experiences",
    title: "Experiences",
    tagline: "Product launches, corporate events, exhibitions, and doctor meets end to end.",
    ctaLabel: "Explore events",
    ctaHref: "/services/event-management",
    services: [
      {
        name: "Event Handling",
        href: "/services/event-management",
        anchorText: "event management company",
      },
    ],
  },
];

export const STATS_STRIP: StatItem[] = [
  {
    value: 40,
    suffix: "+",
    label: "Brands served",
    sublabel: "D2C, healthcare & B2B",
  },
  {
    value: 120,
    suffix: "+",
    label: "Projects delivered",
    sublabel: "Web, brand, print & campaigns",
  },
  {
    value: 15,
    suffix: "+",
    label: "Industries served",
    sublabel: "Ayurveda, FMCG, luxury & more",
  },
  {
    value: 2,
    suffix: "",
    label: "Countries",
    sublabel: "Ahmedabad & London studios",
  },
];

export const FEATURED_WORK: CaseStudy[] = [
  {
    slug: "wellscience",
    client: "WellScience",
    industry: "Healthcare & Wellness",
    services: ["Brand Identity", "Website Design", "E-commerce"],
    result: "High-converting D2C wellness storefront & unified brand system",
    summary:
      "End-to-end digital flagship and product storytelling engineered for clinical trust and online conversions.",
    image: "/assets/wellscience.webp",
    href: "/work/wellscience",
  },
  {
    slug: "house-of-pushpam",
    client: "House of Pushpam",
    industry: "Luxury Jewellery",
    services: ["Brand Development", "Website Design", "Product Shoot"],
    result: "Editorial luxury presence with bespoke showcase experience",
    summary:
      "Crafted a refined visual language and high-speed catalogue experience reflecting artisanal heritage.",
    image: "/assets/pushpam.webp",
    href: "/work/house-of-pushpam",
  },
  {
    slug: "felke-remedies",
    client: "Felke Remedies",
    industry: "Homeopathy & Pharma",
    services: ["Website Design", "Packaging", "Digital Presence"],
    result: "Modernised heritage remedies brand for practitioners & patients",
    summary:
      "Structured product architecture and compliance-ready digital experience built for healthcare buyers.",
    image: "/assets/felke.webp",
    href: "/work/felke-remedies",
  },
  {
    slug: "gut-too-good",
    client: "Gut Too Good",
    industry: "D2C Food & Beverage",
    services: ["Packaging Design", "Shopify Store", "Social Media"],
    result: "Shelf-stopping D2C packaging & scroll-stopping launch campaign",
    summary:
      "Built to stand out on quick-commerce thumbnails and convert health-conscious D2C shoppers.",
    image: "/assets/guttoogood.webp",
    href: "/work/gut-too-good",
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: "01",
    title: "Discover",
    description:
      "We study your business, audience, competitors, and goals before touching a single pixel.",
    image: "/assets/process/01-discovery.webp",
  },
  {
    step: "02",
    title: "Plan",
    description:
      "Clear scope, fixed timeline, transparent pricing, and channel strategy agreed up front.",
    image: "/assets/process/02-planning.webp",
  },
  {
    step: "03",
    title: "Create",
    description:
      "Designers, developers, marketers, and production crew build everything under one roof.",
    image: "/assets/process/03-design.webp",
  },
  {
    step: "04",
    title: "Review",
    description:
      "Structured milestones and live previews so you sign off with full clarity at every stage.",
    image: "/assets/process/05-testing.webp",
  },
  {
    step: "05",
    title: "Deliver & support",
    description:
      "Launch-ready files, training, analytics tracking, and ongoing technical & growth care.",
    image: "/assets/process/06-launch.webp",
  },
];

export const INDUSTRIES: IndustryItem[] = [
  {
    name: "D2C & E-commerce",
    slug: "d2c-ecommerce",
    count: "15+ brands",
    highlight: "Packaging, Shopify stores, performance ads & product shoots",
  },
  {
    name: "Healthcare & Ayurveda",
    slug: "healthcare-ayurveda",
    count: "12+ brands",
    highlight: "Compliant packaging, brand trust, doctor meets & SEO",
  },
  {
    name: "Clinics & Doctors",
    slug: "clinics",
    count: "10+ clinics",
    highlight: "Online reputation, local SEO, websites & corporate shoots",
  },
  {
    name: "FMCG",
    slug: "fmcg",
    count: "8+ brands",
    highlight: "Shelf & quick-commerce packaging, dealer portals & print",
  },
  {
    name: "Real Estate",
    slug: "real-estate",
    count: "6+ projects",
    highlight: "Lead-gen campaigns, brochures, 3D visuals & CRM setup",
  },
  {
    name: "Education",
    slug: "education",
    count: "5+ institutions",
    highlight: "Brand identity, admissions marketing, portals & video",
  },
];

export const REVIEWS: ReviewItem[] = [
  {
    quote:
      "White Ink understood our healthcare positioning from day one. From our website to digital presence, every deliverable felt thoughtful, fast, and aligned with our patients.",
    name: "Dr. Harshil Shah",
    role: "Founder",
    company: "Dr. Harshil Shah Clinic",
    service: "Website & Brand Identity",
    rating: 5,
  },
  {
    quote:
      "Having branding, packaging, and our online store handled by one team saved us months of back-and-forth. Our D2C launch looked cohesive on every channel.",
    name: "Founder Team",
    role: "Leadership",
    company: "WellScience",
    service: "Brand & E-commerce",
    rating: 5,
  },
  {
    quote:
      "They don't just make things look luxury—they plan the structure, speed, and conversion flow. Our jewellery showcase feels effortless on mobile.",
    name: "Design Partner",
    role: "Co-Founder",
    company: "House of Pushpam",
    service: "Website & Product Shoot",
    rating: 5,
  },
  {
    quote:
      "Clear timelines, zero hidden surprises, and a team that actually listens. Their astrology-guided approach gave our brand a name and mark with real meaning.",
    name: "Director",
    role: "Managing Partner",
    company: "Felke Remedies",
    service: "Brand & Digital",
    rating: 5,
  },
];

export const INSTAGRAM_FEED = [
  {
    title: "D2C Packaging Reveal",
    tag: "Packaging",
    image: "/assets/guttoogood.webp",
  },
  {
    title: "Luxury Jewellery Shoot",
    tag: "Production",
    image: "/assets/pmaurajewels.webp",
  },
  {
    title: "Wellness Flagship Launch",
    tag: "Web Design",
    image: "/assets/wellscience.webp",
  },
  {
    title: "Fragrance Brand Identity",
    tag: "Branding",
    image: "/assets/wand.webp",
  },
  {
    title: "Industrial B2B Portal",
    tag: "Technology",
    image: "/assets/sealwell.webp",
  },
  {
    title: "Kidswear E-commerce",
    tag: "Shopify",
    image: "/assets/devikrupa.webp",
  },
];

export const OFFICES = [
  {
    city: "Ahmedabad",
    country: "India Studio",
    address: "Mithakhali, Navrangpura, Ahmedabad, Gujarat 380009",
    phone: "+91-8160511477",
    phoneHref: "tel:+918160511477",
    whatsappHref: "https://wa.me/918160511477",
    mapHref: "https://maps.google.com/?q=Mithakhali,Ahmedabad,380009",
    theme: "light" as const,
  },
  {
    city: "London",
    country: "UK Studio",
    address: "London Studio, United Kingdom (Serving UK & European Brands)",
    phone: "+44-7393071302",
    phoneHref: "tel:+447393071302",
    whatsappHref: "https://wa.me/447393071302",
    mapHref: "https://maps.google.com/?q=London,United+Kingdom",
    theme: "dark" as const,
  },
];

export const HOME_FAQS: FaqItem[] = [
  {
    question: "Do you work outside Ahmedabad?",
    answer:
      "Yes. While our creative and tech studios are in Ahmedabad and London, we work with D2C, healthcare, and B2B clients across India, the UK, and globally through structured online sprints.",
  },
  {
    question: "How do you price projects?",
    answer:
      "We share a written scope, timeline, and fixed quote before starting any project—or a transparent monthly retainer for ongoing marketing, SEO, and social media.",
  },
  {
    question: "How soon can you start?",
    answer:
      "Discovery calls happen within 24 hours of your enquiry, and most brand, web, or marketing engagements kick off within 3–5 working days once the scope is signed off.",
  },
  {
    question: "Do you sign NDAs?",
    answer:
      "Yes. We sign non-disclosure agreements before reviewing sensitive business data, unreleased products, portals, or reputation management briefs.",
  },
  {
    question: "Who will be my contact?",
    answer:
      "You get one dedicated point of contact who coordinates our branding, design, development, marketing, and production specialists—so you never have to chase multiple vendors.",
  },
  {
    question: "Can I hire you for one service only?",
    answer:
      "Absolutely. You can start with a single service—like a logo, packaging, website, or SEO audit—and expand only if and when you need more under one roof.",
  },
];

export const ALL_SERVICE_OPTIONS = SERVICE_GROUPS.flatMap((g) =>
  g.services.map((s) => s.name)
);
