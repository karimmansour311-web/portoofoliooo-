export const SITE = {
  name: "Kareem A. Mohamed",
  title: "Senior SEO Specialist & CRO",
  email: "kareemmansour311@hotmail.com",
  phone: "+20 100 096 5932",
  linkedin: "https://www.linkedin.com/in/kareem-elnaggar1",
  github: "https://github.com/kareemelnaggar1",
  alt: "Kareem A. Mohamed, Senior SEO Specialist and CRO",
};

export type Service = { slug: string; title: string; desc: string; bullets: string[] };

export const SERVICES: Service[] = [
  { slug: "technical-seo", title: "Technical SEO", desc: "Core Web Vitals, schema, crawl budget, log files and site architecture.", bullets: ["Technical audits with Screaming Frog and Sitebulb", "Fix render-blocking CSS and JS, redirect loops and 404s", "JSON-LD schema and XML sitemap optimization"] },
  { slug: "conversion-rate-optimization", title: "Conversion Rate Optimization", desc: "UX audits, landing pages and funnels that turn visits into leads.", bullets: ["UX and CRO audits on landing pages", "A/B testing with VWO and Hotjar", "GA4 and GTM event tracking for forms and clicks"] },
  { slug: "google-ads", title: "Google Ads", desc: "Lead-generation campaigns with clean conversion tracking.", bullets: ["Campaign setup and optimization", "Conversion tracking through GTM and GA4", "Dashboards in Looker Studio"] },
  { slug: "ai-search-optimization-aeo-geo", title: "AI Search (AEO/GEO)", desc: "Be found and cited in AI answers and assistants.", bullets: ["Structured, answer-ready content", "Entity and schema signals", "Audit of how AI search describes your brand"] },
  { slug: "local-seo", title: "Local SEO", desc: "Google Business Profile, citations and location pages.", bullets: ["Google Business Profile optimization", "Local citations with BrightLocal", "Local landing pages with clear CTAs"] },
  { slug: "ecommerce-seo", title: "E-commerce SEO", desc: "Category, product and taxonomy SEO for online stores.", bullets: ["Shopify SEO", "Taxonomy fixes for duplicate content", "Product and category schema"] },
  { slug: "link-building", title: "Link Building", desc: "Authority backlinks and spam cleanup.", bullets: ["Outreach and guest posts with Ahrefs and Pitchbox", "Targeting authoritative industry publications", "Disavow of spam domains"] },
  { slug: "multilingual-seo", title: "Multilingual SEO", desc: "Hreflang and clean markup for international reach.", bullets: ["Hreflang implementation", "International site structure", "Localized SEO for new markets"] },
];

export type Industry = { slug: string; title: string; desc: string };
export const INDUSTRIES: Industry[] = [
  { slug: "real-estate", title: "Real Estate", desc: "GI Properties, Hikal Real Estate and DODEAL directory projects in Dubai and Cairo." },
  { slug: "government", title: "Government", desc: "vision2030.gov.sa: Core Web Vitals, keywords, metadata and backlinks." },
  { slug: "accounting-finance", title: "Accounting & Finance", desc: "kafoocpa.com (Texas): local SEO, Google Business Profile and lead generation." },
  { slug: "ecommerce", title: "E-commerce", desc: "Shopify SEO, taxonomy and duplicate-content fixes." },
  { slug: "local-business", title: "Local Business", desc: "Google Business Profile, citations and local landing pages." },
];

export type Market = { slug: string; title: string; desc: string };
export const MARKETS: Market[] = [
  { slug: "uae", title: "UAE", desc: "SEO and CRO work for property and agency clients in Dubai: GI Properties, Hikal Real Estate and DODEAL." },
  { slug: "uk", title: "UK", desc: "Site speed and technical SEO fixes for fixio.co.uk, a London-based service business." },
  { slug: "usa", title: "USA", desc: "Local SEO and conversion work for kafoocpa.com, an accounting firm in Texas." },
  { slug: "saudi-arabia", title: "Saudi Arabia", desc: "Core Web Vitals, keyword research and backlinks for vision2030.gov.sa and Kisrat Teep." },
  { slug: "egypt", title: "Egypt", desc: "SEO for Hikal Real Estate and DODEAL in Cairo, including technical audits and directory architecture." },
];

export type Project = { slug: string; title: string; meta: string; desc: string };
export const PROJECTS: Project[] = [
  { slug: "gi-properties", title: "GI Properties", meta: "Dubai · Sep 2025 – Present", desc: "Internal linking framework, CRO audits, GTM tracking and Core Web Vitals work for property pages." },
  { slug: "hikal-real-estate", title: "Hikal Real Estate", meta: "Dubai / Cairo · Jan 2024 – Present", desc: "Technical audits, API integration checks and off-plan landing page architecture." },
  { slug: "dodeal-marketing-agency", title: "DODEAL Marketing Agency", meta: "Dubai / Cairo · Nov 2023 – Aug 2024", desc: "Directory re-architecture, schema, hreflang and server migrations." },
  { slug: "vision2030-gov-sa", title: "vision2030.gov.sa", meta: "Riyadh · 2023", desc: "Core Web Vitals, keyword research, metadata and backlinks." },
  { slug: "fixio-co-uk", title: "fixio.co.uk", meta: "London · 2023 – 2024", desc: "Site speed, broken links, meta tags and mobile usability." },
  { slug: "kafoocpa-com", title: "kafoocpa.com", meta: "Texas · 2023", desc: "Local SEO, Google Business Profile and lead capture." },
];

export type Post = { slug: string; title: string; desc: string; service: string };
export const POSTS: Post[] = [
  { slug: "technical-seo-checklist-real-estate-websites", title: "Technical SEO checklist for real estate websites", desc: "Crawl budget, listings, schema and speed fixes that matter for property portals.", service: "technical-seo" },
  { slug: "core-web-vitals-fixes-that-work", title: "Core Web Vitals fixes that work", desc: "Render-blocking CSS and JS, server response and migrations.", service: "technical-seo" },
  { slug: "aeo-geo-getting-cited-by-ai-search", title: "AEO and GEO: getting cited by AI search", desc: "How structured content helps answer engines trust your pages.", service: "ai-search-optimization-aeo-geo" },
  { slug: "cro-audit-property-landing-pages", title: "CRO audit for property landing pages", desc: "Where leads drop off and what to test first.", service: "conversion-rate-optimization" },
  { slug: "internal-linking-framework-large-sites", title: "An internal linking framework for large sites", desc: "Distribute link equity and reduce crawl depth.", service: "technical-seo" },
  { slug: "disavow-spam-backlinks-safely", title: "How to disavow spam backlinks safely", desc: "When to use Search Console and Ahrefs, and when not to.", service: "link-building" },
];

export type Slide = { title: string; text: string; cta: string; href: string | "audit" };
export const SLIDES: Slide[] = [
  { title: "Struggling to rank on Google?", text: "I fix the technical issues holding your site back, then build the content and links that grow organic traffic.", cta: "Get a free SEO audit", href: "audit" },
  { title: "Traffic that doesn’t turn into leads?", text: "CRO audits, landing page architecture and GA4 and GTM tracking show where visitors drop off and what to change.", cta: "See CRO services", href: "/services/conversion-rate-optimization" },
  { title: "Missing from AI answers?", text: "AEO and GEO work gives AI search structured content and entity signals it can find and cite.", cta: "Explore AI search", href: "/services/ai-search-optimization-aeo-geo" },
];

export type NavItem = { label: string; href: string; children?: { label: string; href: string }[] };
export const NAV: NavItem[] = [
  { label: "Services", href: "/services", children: SERVICES.map((s) => ({ label: s.title, href: `/services/${s.slug}` })) },
  { label: "Industries", href: "/industries", children: INDUSTRIES.map((i) => ({ label: i.title, href: `/industries/${i.slug}` })) },
  { label: "Markets", href: "/markets", children: MARKETS.map((m) => ({ label: `SEO in ${m.title}`, href: `/markets/${m.slug}` })) },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Resources", href: "/blog", children: [{ label: "Blog", href: "/blog" }, { label: "Case studies", href: "/portfolio" }, { label: "Free SEO audit", href: "/contact" }] },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];
