export interface CaseStudyDetail {
  slug: string;
  client: string;
  industry: string;
  industrySlug: string;
  serviceCategory: string;
  services: string[];
  serviceLinks: { label: string; anchorText: string; href: string }[];
  duration: string;
  resultHeadline: string;
  summary: string;
  image: string;
  challenge: string;
  whatWeDid: string[];
  results: { metric: string; label: string }[];
  testimonial: {
    quote: string;
    author: string;
    role: string;
  };
}

export const WORK_META = {
  title: "Our Work | White Ink Design Studio Portfolio",
  description:
    "See logos, packaging, campaigns, websites and shoots White Ink has created for brands across India and the UK.",
};

export const WORK_SERVICE_FILTERS = [
  "All",
  "Brand",
  "Digital Marketing",
  "Packaging & Print",
  "Website & Tech",
  "Production",
];

export const WORK_INDUSTRY_FILTERS = [
  { label: "All", slug: "all" },
  { label: "D2C & E-commerce", slug: "d2c-ecommerce" },
  { label: "Healthcare & Ayurveda", slug: "healthcare-ayurveda" },
  { label: "Clinics", slug: "clinics" },
  { label: "FMCG", slug: "fmcg" },
  { label: "Jewellery & Luxury", slug: "jewellery-luxury" },
  { label: "Industrial & B2B", slug: "industrial-b2b" },
];

export const CASE_STUDIES: CaseStudyDetail[] = [
  {
    slug: "wellscience",
    client: "WellScience",
    industry: "Healthcare & Ayurveda",
    industrySlug: "healthcare-ayurveda",
    serviceCategory: "Website & Tech",
    services: ["Brand Identity", "Website Design", "E-commerce"],
    serviceLinks: [
      {
        label: "Website Design",
        anchorText: "website design company",
        href: "/services/website-design",
      },
      {
        label: "Brand Development",
        anchorText: "branding agency",
        href: "/services/brand-development",
      },
    ],
    duration: "6 weeks",
    resultHeadline: "High-converting D2C wellness storefront & unified brand system",
    summary:
      "End-to-end digital flagship and product storytelling engineered for clinical trust and online conversions.",
    image: "/assets/wellscience.webp",
    challenge:
      "WellScience needed a digital flagship that communicated clinical credibility while making it effortless for D2C wellness buyers to browse formulations and order online.",
    whatWeDid: [
      "Structured product hierarchy and symptom-led discovery flows for faster buyer decisions.",
      "Designed a clean, luxury editorial UI system grounded in healthcare trust.",
      "Built a mobile-first storefront with fast checkout, WhatsApp support, and SEO-ready product pages.",
    ],
    results: [
      { metric: "95+", label: "Mobile PageSpeed & Core Web Vitals focus" },
      { metric: "3x", label: "Faster product discovery to checkout flow" },
      { metric: "100%", label: "Unified brand system across web & packs" },
    ],
    testimonial: {
      quote:
        "Having branding, packaging, and our online store handled by one team saved us months of back-and-forth. Our launch looked cohesive on every channel.",
      author: "Founder Team",
      role: "WellScience",
    },
  },
  {
    slug: "house-of-pushpam",
    client: "House of Pushpam",
    industry: "Jewellery & Luxury",
    industrySlug: "jewellery-luxury",
    serviceCategory: "Website & Tech",
    services: ["Brand Development", "Website Design", "Product Shoot"],
    serviceLinks: [
      {
        label: "Brand Development",
        anchorText: "branding agency",
        href: "/services/brand-development",
      },
      {
        label: "Product Shoot",
        anchorText: "product photography studio",
        href: "/services/product-photography",
      },
    ],
    duration: "5 weeks",
    resultHeadline: "Editorial luxury presence with bespoke showcase experience",
    summary:
      "Crafted a refined visual language and high-speed catalogue experience reflecting artisanal heritage.",
    image: "/assets/pushpam.webp",
    challenge:
      "House of Pushpam wanted their online showcase to carry the same warmth, craftsmanship, and exclusivity as their in-studio jewellery consultations.",
    whatWeDid: [
      "Created an editorial typography and warm luxury palette tailored to fine jewellery.",
      "Directed crisp product imagery highlighting stonework and artisanal detailing.",
      "Built a responsive catalogue with direct WhatsApp appointment & enquiry triggers.",
    ],
    results: [
      { metric: "2.4x", label: "Increase in qualified jewellery enquiries" },
      { metric: "<1.5s", label: "Optimized WebP gallery load time" },
      { metric: "100%", label: "Bespoke mobile-first catalogue experience" },
    ],
    testimonial: {
      quote:
        "They don't just make things look luxury—they plan the structure, speed, and conversion flow. Our jewellery showcase feels effortless on mobile.",
      author: "Design Partner",
      role: "House of Pushpam",
    },
  },
  {
    slug: "felke-remedies",
    client: "Felke Remedies",
    industry: "Healthcare & Ayurveda",
    industrySlug: "healthcare-ayurveda",
    serviceCategory: "Brand",
    services: ["Brand Identity", "Packaging Design", "Website Design"],
    serviceLinks: [
      {
        label: "Logo & Brand Identity",
        anchorText: "logo design company",
        href: "/services/logo-design",
      },
      {
        label: "Package Designing",
        anchorText: "packaging design agency",
        href: "/services/packaging-design",
      },
    ],
    duration: "7 weeks",
    resultHeadline: "Modernised heritage remedies brand for practitioners & patients",
    summary:
      "Structured product architecture and compliance-ready digital experience built for healthcare buyers.",
    image: "/assets/felke.webp",
    challenge:
      "Felke Remedies had strong practitioner recall but needed a cohesive brand identity and digital catalogue that worked across doctors, pharmacies, and online buyers.",
    whatWeDid: [
      "Refreshed brand identity and visual consistency across packaging and digital touchpoints.",
      "Organised remedies by category and usage so doctors and patients find formulations quickly.",
      "Built an SEO-friendly website with clean enquiry and distribution touchpoints.",
    ],
    results: [
      { metric: "40+", label: "Product SKUs structured clearly online" },
      { metric: "2x", label: "Faster practitioner & dealer catalogue access" },
      { metric: "100%", label: "Compliance-checked brand & pack system" },
    ],
    testimonial: {
      quote:
        "Clear timelines, zero hidden surprises, and a team that actually listens. Our brand now feels modern while respecting our heritage.",
      author: "Director",
      role: "Felke Remedies",
    },
  },
  {
    slug: "gut-too-good",
    client: "Gut Too Good",
    industry: "FMCG",
    industrySlug: "fmcg",
    serviceCategory: "Packaging & Print",
    services: ["Packaging Design", "Shopify Store", "Social Media"],
    serviceLinks: [
      {
        label: "Package Designing",
        anchorText: "packaging design agency",
        href: "/services/packaging-design",
      },
      {
        label: "Social Media Marketing",
        anchorText: "social media marketing agency",
        href: "/services/social-media-marketing",
      },
    ],
    duration: "5 weeks",
    resultHeadline: "Shelf-stopping D2C packaging & scroll-stopping launch campaign",
    summary:
      "Built to stand out on quick-commerce thumbnails and convert health-conscious D2C shoppers.",
    image: "/assets/guttoogood.webp",
    challenge:
      "In crowded quick-commerce and D2C wellness feeds, Gut Too Good needed packaging that stayed readable at thumbnail size and communicated gut-health benefits instantly.",
    whatWeDid: [
      "Designed high-contrast front-of-pack hierarchy tested for Blinkit, Zepto, and Amazon thumbnails.",
      "Prepared print-ready dielines and FSSAI-compliant nutrition & label layouts.",
      "Launched a cohesive D2C storefront and social launch creatives.",
    ],
    results: [
      { metric: "35%", label: "Higher click-through on D2C product cards" },
      { metric: "100%", label: "Quick-commerce thumbnail readability" },
      { metric: "3-in-1", label: "Packaging, web & social launch under one roof" },
    ],
    testimonial: {
      quote:
        "From dielines to our launch creatives, White Ink made sure our packs popped both on the shelf and on phone screens.",
      author: "Founding Team",
      role: "Gut Too Good",
    },
  },
  {
    slug: "devikrupa-kidswear",
    client: "Devikrupa Kidswear",
    industry: "D2C & E-commerce",
    industrySlug: "d2c-ecommerce",
    serviceCategory: "Website & Tech",
    services: ["E-commerce Website", "UI/UX Design", "Product Shoot"],
    serviceLinks: [
      {
        label: "Website Design",
        anchorText: "website design company",
        href: "/services/website-design",
      },
      {
        label: "UI/UX Design",
        anchorText: "UI UX design agency",
        href: "/services/ui-ux-design",
      },
    ],
    duration: "4 weeks",
    resultHeadline: "Fast mobile-first kidswear store built for repeat family orders",
    summary:
      "Intuitive age/size filtering and clean product photography engineered for smooth mobile shopping.",
    image: "/assets/devikrupa.webp",
    challenge:
      "Parents shopping on mobile needed quick age-group filtering, clear fabric details, and frictionless checkout without slow page loads.",
    whatWeDid: [
      "Designed a joyful yet uncluttered UI with age-group and occasion filters.",
      "Optimised product galleries in WebP for instant mobile browsing.",
      "Integrated WhatsApp order assistance and streamlined checkout.",
    ],
    results: [
      { metric: "42%", label: "Faster mobile product filtering" },
      { metric: "90+", label: "Mobile performance score" },
      { metric: "24/7", label: "Automated storefront + WhatsApp support" },
    ],
    testimonial: {
      quote:
        "Our customers love how easy it is to pick sizes and order right from their phones.",
      author: "Store Owner",
      role: "Devikrupa Kidswear",
    },
  },
  {
    slug: "pm-aura-jewels",
    client: "PM Aura Jewels",
    industry: "Jewellery & Luxury",
    industrySlug: "jewellery-luxury",
    serviceCategory: "Production",
    services: ["Brand Identity", "Product Shoot", "Website Design"],
    serviceLinks: [
      {
        label: "Product Shoot",
        anchorText: "product photography studio",
        href: "/services/product-photography",
      },
      {
        label: "Website Design",
        anchorText: "website design company",
        href: "/services/website-design",
      },
    ],
    duration: "5 weeks",
    resultHeadline: "Luxury digital showcase pairing high-detail shoots with web craft",
    summary:
      "Elevated brand perception for fine jewellery buyers across India and international markets.",
    image: "/assets/pmaurajewels.webp",
    challenge:
      "PM Aura Jewels needed studio-grade visual consistency across their website and social channels to match the craftsmanship of their pieces.",
    whatWeDid: [
      "Produced macro-detail jewellery photography and lifestyle lookbook assets.",
      "Built a refined luxury web presence with fast image rendering.",
      "Aligned brand typography, gold accents, and enquiry journeys.",
    ],
    results: [
      { metric: "3x", label: "Longer average session duration on collections" },
      { metric: "50+", label: "High-detail SKU visuals delivered" },
      { metric: "100%", label: "Consistent luxury identity" },
    ],
    testimonial: {
      quote:
        "Every collection now looks cohesive and premium across our website and Instagram.",
      author: "Leadership Team",
      role: "PM Aura Jewels",
    },
  },
  {
    slug: "wand-fragrance",
    client: "Wand Fragrance",
    industry: "D2C & E-commerce",
    industrySlug: "d2c-ecommerce",
    serviceCategory: "Brand",
    services: ["Brand Development", "Packaging Design", "Website Design"],
    serviceLinks: [
      {
        label: "Brand Development",
        anchorText: "branding agency",
        href: "/services/brand-development",
      },
      {
        label: "Package Designing",
        anchorText: "packaging design agency",
        href: "/services/packaging-design",
      },
    ],
    duration: "6 weeks",
    resultHeadline: "Sensory luxury D2C identity from bottle packaging to online store",
    summary:
      "Distinctive fragrance storytelling designed to win first-time D2C buyers without smelling in person.",
    image: "/assets/wand.webp",
    challenge:
      "Selling fragrance online requires strong visual mood, clear scent-note storytelling, and unboxing-worthy packaging.",
    whatWeDid: [
      "Crafted brand positioning, scent-note visual cards, and editorial typography.",
      "Designed luxury bottle labels and rigid box packaging.",
      "Launched a D2C storefront optimised for storytelling and gifting.",
    ],
    results: [
      { metric: "2.1x", label: "Higher add-to-cart rate on signature scents" },
      { metric: "100%", label: "Gift-ready packaging & digital alignment" },
      { metric: "48h", label: "Rapid concept-to-prototype turnaround" },
    ],
    testimonial: {
      quote:
        "White Ink translated scent notes into a visual world that customers immediately connect with.",
      author: "Founder",
      role: "Wand Fragrance",
    },
  },
  {
    slug: "dr-harshil-shah",
    client: "Dr. Harshil Shah",
    industry: "Clinics",
    industrySlug: "clinics",
    serviceCategory: "Digital Marketing",
    services: ["Website Design", "SEO", "Reputation Management"],
    serviceLinks: [
      {
        label: "SEO",
        anchorText: "SEO company",
        href: "/services/seo-services",
      },
      {
        label: "Reputation Management",
        anchorText: "online reputation management company",
        href: "/services/online-reputation-management",
      },
    ],
    duration: "Ongoing + 3 weeks build",
    resultHeadline: "Patient-first clinic website, local SEO & verified Google trust",
    summary:
      "Built clinical authority online with fast appointment booking and local search visibility.",
    image: "/assets/dr-harshil-shah.webp",
    challenge:
      "Patients searching for specialist care needed clear treatment explanations, verified reviews, and a 1-tap way to book consultations.",
    whatWeDid: [
      "Designed a calm, trustworthy medical website with clear treatment pages.",
      "Optimised Google Business Profile and local SEO for Ahmedabad searches.",
      "Added direct WhatsApp and phone appointment booking flows.",
    ],
    results: [
      { metric: "4.9★", label: "Strong Google review trust presence" },
      { metric: "2.8x", label: "Increase in monthly appointment enquiries" },
      { metric: "Page 1", label: "Local search visibility for key treatments" },
    ],
    testimonial: {
      quote:
        "White Ink understood our healthcare positioning from day one. Every deliverable felt thoughtful, fast, and aligned with our patients.",
      author: "Dr. Harshil Shah",
      role: "Founder",
    },
  },
  {
    slug: "vioniq",
    client: "Vioniq",
    industry: "D2C & E-commerce",
    industrySlug: "d2c-ecommerce",
    serviceCategory: "Website & Tech",
    services: ["UI/UX Design", "Website Design", "Performance Marketing"],
    serviceLinks: [
      {
        label: "UI/UX Design",
        anchorText: "UI UX design agency",
        href: "/services/ui-ux-design",
      },
      {
        label: "Performance Marketing",
        anchorText: "performance marketing agency",
        href: "/services/performance-marketing",
      },
    ],
    duration: "4 weeks",
    resultHeadline: "Conversion-focused D2C landing experience & ad-ready storefront",
    summary:
      "High-velocity UI system built to turn paid traffic into measurable enquiries and orders.",
    image: "/assets/vioniq.webp",
    challenge:
      "Vioniq needed a sharp, modern web experience that could handle paid campaign traffic without losing visitors at the first fold.",
    whatWeDid: [
      "Redesigned above-the-fold value proposition and mobile CTA hierarchy.",
      "Built reusable product and feature blocks for rapid campaign testing.",
      "Connected GA4, Meta Pixel, and conversion tracking.",
    ],
    results: [
      { metric: "38%", label: "Lower bounce rate on campaign landing pages" },
      { metric: "100%", label: "Pixel & GA4 conversion tracking accuracy" },
      { metric: "<1.2s", label: "First contentful paint on mobile" },
    ],
    testimonial: {
      quote:
        "Our ad traffic finally lands on a site built to convert.",
      author: "Growth Team",
      role: "Vioniq",
    },
  },
  {
    slug: "sealwell-packaging",
    client: "Sealwell Packaging",
    industry: "Industrial & B2B",
    industrySlug: "industrial-b2b",
    serviceCategory: "Website & Tech",
    services: ["Website Design", "SEO", "Customised Portals"],
    serviceLinks: [
      {
        label: "Customised Portals",
        anchorText: "web portal development company",
        href: "/services/custom-portal-development",
      },
      {
        label: "Website Design",
        anchorText: "website design company",
        href: "/services/website-design",
      },
    ],
    duration: "6 weeks",
    resultHeadline: "B2B industrial catalogue & structured RFQ lead pipeline",
    summary:
      "Transformed an industrial packaging manufacturer's digital presence into a 24/7 B2B enquiry engine.",
    image: "/assets/sealwell.webp",
    challenge:
      "B2B buyers needed technical specifications, packaging formats, and fast bulk quote requests without endless phone tag.",
    whatWeDid: [
      "Structured B2B product categories with clear technical spec sheets.",
      "Built fast RFQ enquiry forms routed straight to the sales team.",
      "Optimised industrial search keywords for pan-India B2B discovery.",
    ],
    results: [
      { metric: "2.5x", label: "Increase in qualified B2B bulk RFQs" },
      { metric: "100%", label: "Structured product & spec catalogue" },
      { metric: "Pan-India", label: "B2B lead reach across manufacturing hubs" },
    ],
    testimonial: {
      quote:
        "Buyers now arrive on calls already knowing our specs and ready to request quotes.",
      author: "Management Team",
      role: "Sealwell Packaging",
    },
  },
];
