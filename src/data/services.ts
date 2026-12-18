import { DATA } from "@/data/resume";
import { slugify } from "@/lib/utils";

interface ServiceDef {
  title: string;
  description: string;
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
    keywords: ["SaaS", "multi-tenant", "Next.js", "Node.js"],
  },
  {
    title: "E-commerce Store & Checkout",
    description:
      "Online stores with product catalogs, cart, real-time inventory tracking, and secure Stripe/payment gateway checkout.",
    keywords: ["E-commerce", "e-commerce", "Stripe", "Payment Gateway"],
  },
  {
    title: "Custom CRM & Admin Dashboards",
    description:
      "Admin panels and custom CRMs for managing leads, orders, bookings, staff roles, and live business analytics.",
    keywords: ["CRM", "dashboard", "admin"],
  },
  {
    title: "Booking & Lead Follow-up Systems",
    description:
      "Service booking portals and automated lead-capture/follow-up tools that turn enquiries into confirmed jobs.",
    keywords: ["Booking", "booking", "Lead", "Follow-up"],
  },
  {
    title: "Business Websites & Landing Pages",
    description:
      "Fast, mobile-first brand websites and high-converting landing pages tailored for startups and local businesses.",
    keywords: ["Landing", "Website", "Storefront", "Responsive"],
  },
  {
    title: "AI Automation & API Integrations",
    description:
      "AI-drafted workflows, transactional email (Postmark), payment webhooks, and third-party API integrations.",
    keywords: ["AI", "Postmark", "Stripe", "REST API"],
  },
  {
    title: "SEO Optimization (Technical & On-Page)",
    description:
      "Technical SEO, structured data (JSON-LD), sitemaps, meta tags, and Core Web Vitals tuning to rank higher on Google.",
    keywords: ["Next.js", "Static", "Optimized"],
  },
  {
    title: "Social Media Management",
    description:
      "Content strategy, regular posting, brand positioning, and audience growth across LinkedIn, Instagram, and X.",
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
