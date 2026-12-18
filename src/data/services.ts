import { DATA } from "@/data/resume";
import { slugify } from "@/lib/utils";

interface ServiceDef {
  title: string;
  description: string;
  idealFor: string;
  deliverables: string[];
  pricingNote: string;
  /**
   * Case-insensitive terms matched against each project's technologies,
   * title and short description — used to surface real, relevant project
   * evidence on the service's page instead of hardcoded/invented examples.
   */
  keywords: string[];
}

const SERVICE_DEFS: readonly ServiceDef[] = [
  {
    title: "Full Stack Web & SaaS Development",
    description:
      "End-to-end web apps and multi-tenant SaaS platforms — React/Next.js frontends with Node.js APIs and MongoDB/PostgreSQL.",
    idealFor:
      "Founders and teams launching a new SaaS product, customer portal, or scalable web application from scratch.",
    deliverables: [
      "System architecture & database schema (MongoDB / PostgreSQL)",
      "Responsive React / Next.js frontend with clean UI",
      "Secure Node.js / Express REST APIs with JWT & role-based access",
      "Payment, email & cloud deployment setup (Vercel / AWS)",
    ],
    pricingNote: "Timeline & pricing are discussed after reviewing your project scope.",
    keywords: ["SaaS", "multi-tenant", "Next.js", "Node.js"],
  },
  {
    title: "E-commerce Store & Checkout",
    description:
      "Online stores with product catalogs, cart, real-time inventory tracking, and secure Stripe/payment gateway checkout.",
    idealFor:
      "Retail brands, D2C businesses, and multi-vendor stores needing fast storefronts and reliable checkout flows.",
    deliverables: [
      "Product catalog, search, filters, wishlist & cart persistence",
      "Real-time stock validation & Redis caching to prevent overselling",
      "Stripe / payment gateway integration with webhook confirmation",
      "Order management & inventory admin panel",
    ],
    pricingNote: "Timeline & pricing are discussed based on catalog size and integrations.",
    keywords: ["E-commerce", "e-commerce", "Stripe", "Payment Gateway"],
  },
  {
    title: "Custom CRM & Admin Dashboards",
    description:
      "Admin panels and custom CRMs for managing leads, orders, bookings, staff roles, and live business analytics.",
    idealFor:
      "Growing businesses replacing spreadsheets or rigid off-the-shelf CRMs with workflows tailored to their team.",
    deliverables: [
      "Role-based dashboards (Admin, Manager, Staff) with granular permissions",
      "Lead pipelines, order tracking, customer history & reporting",
      "Fast data tables with search, filtering, exports & bulk actions",
      "Audit logs and real-time status updates",
    ],
    pricingNote: "Timeline & pricing are discussed based on modules and user roles.",
    keywords: ["CRM", "dashboard", "admin"],
  },
  {
    title: "Booking & Lead Follow-up Systems",
    description:
      "Service booking portals and automated lead-capture/follow-up tools that turn enquiries into confirmed jobs.",
    idealFor:
      "Salons, clinics, cleaning services, driving schools, and local service teams managing appointments or enquiries.",
    deliverables: [
      "Real-time slot availability & conflict-free booking locks",
      "Lead capture forms, pipeline stages & follow-up reminders",
      "Automated email/SMS notifications & booking confirmations",
      "Customer self-service portal & staff schedule view",
    ],
    pricingNote: "Timeline & pricing are discussed after mapping your booking workflow.",
    keywords: ["Booking", "booking", "Lead", "Follow-up"],
  },
  {
    title: "Business Websites & Landing Pages",
    description:
      "Fast, mobile-first brand websites and high-converting landing pages tailored for startups and local businesses.",
    idealFor:
      "Businesses needing a sharp online presence, multilingual storefront, or product launch page that loads fast.",
    deliverables: [
      "Mobile-first responsive UI with smooth animations",
      "Static export / SSR Next.js build for instant page loads",
      "Multi-language / RTL support (e.g., English & Arabic) if needed",
      "Contact / enquiry forms wired to your email or CRM",
    ],
    pricingNote: "Timeline & pricing are discussed based on number of pages and design scope.",
    keywords: ["Landing", "Website", "Storefront", "Responsive"],
  },
  {
    title: "AI Automation & API Integrations",
    description:
      "AI-drafted workflows, transactional email (Postmark), payment webhooks, and third-party API integrations.",
    idealFor:
      "Products and teams looking to automate repetitive replies, connect external services, or add AI-assisted features.",
    deliverables: [
      "AI reply drafting & smart follow-up workflows with human-in-the-loop review",
      "Transactional & marketing email streams (Postmark / SMTP)",
      "Stripe payments, webhooks & idempotent billing sync",
      "Clean, documented API connectors for existing codebases",
    ],
    pricingNote: "Timeline & pricing are discussed based on API complexity and volume.",
    keywords: ["AI", "Postmark", "Stripe", "REST API"],
  },
  {
    title: "SEO Optimization (Technical & On-Page)",
    description:
      "Technical SEO, structured data (JSON-LD), sitemaps, meta tags, and Core Web Vitals tuning to rank higher on Google.",
    idealFor:
      "Websites and stores that want stronger organic search visibility, faster load times, and clean indexing.",
    deliverables: [
      "Dynamic metadata, OpenGraph tags & canonical URLs",
      "JSON-LD structured data (Organization, Service, Article, FAQ)",
      "XML sitemap, robots.txt & crawlability fixes",
      "Image optimization, lazy loading & Core Web Vitals improvements",
    ],
    pricingNote: "Timeline & pricing are discussed after auditing your current site.",
    keywords: ["Next.js", "Static", "Optimized"],
  },
  {
    title: "Social Media Management",
    description:
      "Content strategy, regular posting, brand positioning, and audience growth across LinkedIn, Instagram, and X.",
    idealFor:
      "Founders, SaaS products, and local brands wanting consistent social presence without managing it daily.",
    deliverables: [
      "Monthly content calendar aligned with product launches & offers",
      "Post copywriting, visual direction & consistent publishing schedule",
      "Profile optimization across LinkedIn, Instagram, and X",
      "Engagement tracking & monthly growth summary",
    ],
    pricingNote: "Monthly retainer & scope are discussed based on platforms and posting frequency.",
    keywords: [],
  },
];

export const SERVICES = SERVICE_DEFS.map((s) => ({
  ...s,
  slug: slugify(s.title),
}));

export type Service = (typeof SERVICES)[number];

/** Real projects whose stack/description genuinely match this service — no invented examples. */
export function relatedProjectsFor(service: Pick<ServiceDef, "keywords">) {
  if (service.keywords.length === 0) return [];
  const terms = service.keywords.map((k) => k.toLowerCase());

  return DATA.projects.filter((project) => {
    const haystack = [
      project.title,
      project.shortDescription,
      ...project.technologies,
    ]
      .join(" ")
      .toLowerCase();
    return terms.some((term) => haystack.includes(term));
  });
}
