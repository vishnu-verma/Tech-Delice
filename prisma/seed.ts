import "dotenv/config";
import bcrypt from "bcryptjs";
import { PrismaClient } from "../src/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

const connectionString = process.env.DATABASE_URL;
if (!connectionString) {
  throw new Error("DATABASE_URL is not set. Copy .env.example to .env and configure it.");
}

const prisma = new PrismaClient({ adapter: new PrismaPg(connectionString) });

const allModules = [
  "dashboard",
  "categories",
  "services",
  "packages",
  "offers",
  "leads",
  "appointments",
  "content",
  "portfolio",
  "case-studies",
  "testimonials",
  "team",
  "blogs",
  "faqs",
  "pages",
  "menus",
  "seo",
  "media",
  "users",
  "activity",
  "settings",
];

const roles = [
  { name: "Super Admin", description: "Full access to every module", permissions: ["*"] },
  {
    name: "Admin",
    description: "Operational administrator",
    permissions: allModules,
  },
  {
    name: "Sales Executive",
    description: "Lead, enquiry and appointment management",
    permissions: ["dashboard", "services", "packages", "offers", "leads", "appointments", "portfolio", "case-studies"],
  },
  {
    name: "Content Manager",
    description: "Website content and marketing assets",
    permissions: ["dashboard", "services", "packages", "offers", "content", "portfolio", "case-studies", "testimonials", "team", "blogs", "faqs", "pages", "menus", "seo", "media"],
  },
];

const categorySeeds = [
  {
    name: "Website Design & Development",
    slug: "website-design-development",
    description: "Conversion-focused websites, web applications and digital products.",
    services: [
      ["Website Design", "Custom website design focused on brand, usability and conversion."],
      ["UI/UX Design", "Research-led interface and experience design for digital products."],
      ["Landing Page Design", "High-converting landing pages for campaigns and offers."],
      ["Website Redesign", "Modernize existing websites while preserving SEO equity."],
      ["Website Development", "Fast, secure and scalable website development."],
      ["Full-Stack Development", "End-to-end web application development and integrations."],
      ["Corporate Website Development", "Professional corporate websites and portals."],
      ["Business Website Development", "Lead-generation websites for growing businesses."],
      ["Website Maintenance", "Updates, security, backups and performance monitoring."],
      ["Domain and Hosting", "Domain registration, hosting setup and DNS management."],
    ],
  },
  {
    name: "E-commerce Development",
    slug: "ecommerce-development",
    description: "Online stores and commerce experiences built to sell.",
    services: [
      ["E-commerce Development", "Custom online store development and launch."],
      ["Shopify Development", "Shopify store design, development and optimization."],
      ["WooCommerce Development", "WooCommerce stores with payments and integrations."],
      ["Custom Web Application Development", "Tailored web applications for business workflows."],
      ["CRM Development", "CRM systems and lead-management workflows."],
      ["Mobile App Development", "Cross-platform mobile applications."],
      ["IT Solutions", "Business technology, integrations and automation."],
    ],
  },
  {
    name: "Search Engine Optimization",
    slug: "search-engine-optimization",
    description: "SEO strategies that improve visibility, traffic and enquiries.",
    services: [
      ["Search Engine Optimization", "Complete SEO strategy, execution and reporting."],
      ["Local SEO", "Local search visibility for location-based businesses."],
      ["Technical SEO", "Crawlability, indexing, speed and architecture fixes."],
      ["E-commerce SEO", "Product, category and marketplace SEO for online stores."],
      ["Small Business SEO", "Practical SEO programs for small businesses."],
      ["AI SEO", "Search optimization for AI answers and modern discovery."],
      ["SEO Audit", "Detailed technical, content and competitive SEO audit."],
    ],
  },
  {
    name: "Digital Marketing",
    slug: "digital-marketing",
    description: "Integrated marketing programs designed around business goals.",
    services: [
      ["Digital Marketing Services", "Full-service digital marketing strategy and execution."],
      ["Content Marketing", "SEO content, campaign assets and editorial planning."],
      ["Email Marketing", "Lifecycle email campaigns, automation and segmentation."],
      ["Lead Generation", "Qualified lead generation across search and social."],
      ["Online Reputation Management", "Review management and brand reputation programs."],
    ],
  },
  {
    name: "Social Media Marketing",
    slug: "social-media-marketing",
    description: "Social presence, community and paid social programs.",
    services: [
      ["Social Media Marketing", "Channel strategy, content and community management."],
      ["Social Media Management", "Monthly management, reporting and approvals."],
      ["Facebook Marketing", "Facebook ads and organic page growth."],
      ["Instagram Marketing", "Instagram content, reels and ad campaigns."],
      ["LinkedIn Marketing", "B2B LinkedIn content and lead generation."],
    ],
  },
  {
    name: "Paid Advertising",
    slug: "paid-advertising",
    description: "Performance advertising across search and social platforms.",
    services: [
      ["Performance Marketing", "Data-driven campaigns focused on ROI and leads."],
      ["Google Ads", "Search, display, shopping and YouTube advertising."],
      ["Meta Ads", "Facebook and Instagram performance campaigns."],
      ["PPC Advertising", "Pay-per-click campaign setup, testing and optimization."],
    ],
  },
  {
    name: "Branding & Creative Design",
    slug: "branding-creative-design",
    description: "Brand identity, creative assets and visual communication.",
    services: [
      ["Logo Design", "Distinctive logo systems for modern brands."],
      ["Graphic Design", "Marketing creatives, decks and visual assets."],
      ["Brand Identity", "Visual identity systems and brand guidelines."],
      ["Social Media Creatives", "Scroll-stopping social creatives and templates."],
      ["Corporate Profile Design", "Corporate brochures, profiles and sales decks."],
      ["Video Editing", "Promotional, social and corporate video editing."],
    ],
  },
  {
    name: "Software & IT Solutions",
    slug: "software-it-solutions",
    description: "Practical technology solutions for operations and growth.",
    services: [
      ["IT Solutions", "Technology consulting, setup and support."],
      ["Custom Web Application Development", "Bespoke applications for internal teams."],
      ["CRM Development", "Sales pipelines, customer data and follow-up systems."],
      ["Website Maintenance", "Security updates, backups and technical support."],
    ],
  },
] as const;

const pageSeeds = [
  {
    slug: "privacy-policy",
    title: "Privacy Policy",
    content:
      "This privacy policy explains how Tech Delice collects, uses and protects information submitted through this website. It covers enquiry forms, contact details, usage data and administrative records. Users should review this page before submitting personal or business information and contact the company for any privacy-related questions.",
  },
  {
    slug: "terms-and-conditions",
    title: "Terms and Conditions",
    content:
      "These terms govern use of the Tech Delice website and the process for requesting services, proposals and consultations. Final scope, pricing, timelines and deliverables are confirmed in a written proposal or agreement before work begins.",
  },
  {
    slug: "cancellation-policy",
    title: "Cancellation Policy",
    content:
      "Consultation bookings and project engagements may be cancelled or rescheduled according to the terms agreed in the proposal or service agreement. Please contact the team as early as possible for any scheduling changes.",
  },
  {
    slug: "refund-policy",
    title: "Refund Policy",
    content:
      "Refund eligibility depends on the service agreement, delivery stage and work already completed. Any advance payments, milestones and cancellation charges are handled as agreed in the signed proposal or contract.",
  },
  {
    slug: "cookie-policy",
    title: "Cookie Policy",
    content:
      "This website may use cookies and similar technologies for essential functionality, analytics and marketing measurement where enabled. Users can control cookies through their browser settings.",
  },
  {
    slug: "disclaimer",
    title: "Disclaimer",
    content:
      "Website content is provided for general information only. Service outcomes, timelines and results depend on client inputs, market conditions and agreed scope. Nothing on this website is a guarantee of rankings, traffic or revenue.",
  },
];

const faqSeeds = [
  {
    question: "How do I request a proposal from Tech Delice?",
    answer: "Use the contact or consultation form with your website URL, required service and project requirements. The team will review the requirement and share a suitable next step.",
    category: "General",
  },
  {
    question: "Do you provide fixed pricing for every service?",
    answer: "Pricing depends on scope, platforms, integrations and timelines. Where fixed packages are available they are shown on the website; otherwise a custom quote is prepared after discovery.",
    category: "Pricing",
  },
  {
    question: "How long does a typical website project take?",
    answer: "Timelines vary by complexity. A focused business website can take a few weeks, while e-commerce or custom application projects require detailed planning and may take longer.",
    category: "Process",
  },
  {
    question: "Can you redesign an existing website without losing SEO?",
    answer: "Yes. Redesign projects should include URL mapping, redirect planning, content migration and technical SEO checks to preserve search visibility.",
    category: "Website",
  },
  {
    question: "What information is needed for a free website audit?",
    answer: "Share the website URL and any specific concerns such as speed, leads, rankings or conversion. The audit request is submitted through the website audit form.",
    category: "Audit",
  },
  {
    question: "Do you work with clients outside India?",
    answer: "Yes. Discovery calls and project communication can be handled remotely for clients in different countries and time zones.",
    category: "General",
  },
];

const blogSeeds = [
  {
    title: "A practical website redesign checklist for growing businesses",
    slug: "website-redesign-checklist",
    excerpt: "What to review before redesigning a website so content, SEO and conversions are protected.",
    content:
      "A website redesign should improve clarity, speed and conversion without losing existing search visibility. Start with an audit of current pages, technical issues, analytics and lead sources. Map important URLs, preserve content that ranks and plan redirects before launch. Then improve navigation, page structure, mobile experience and call-to-action placement. After launch, monitor Search Console, analytics and form submissions to confirm the redesign is working.",
    category: "Web Development",
    publishedAt: new Date(),
  },
  {
    title: "SEO basics every small business should track",
    slug: "seo-basics-small-business",
    excerpt: "Core SEO signals small businesses should monitor before investing in advanced campaigns.",
    content:
      "Small businesses do not need complicated dashboards to understand SEO progress. Track indexing, organic impressions, clicks, top landing pages, conversion actions and technical errors. Keep titles and descriptions clear, publish useful content and ensure the website is fast on mobile. Local businesses should also maintain accurate business information and collect genuine customer reviews.",
    category: "SEO",
    publishedAt: new Date(),
  },
  {
    title: "How to choose the right digital marketing partner",
    slug: "choosing-digital-marketing-partner",
    excerpt: "Questions to ask before hiring an agency for SEO, ads or social media.",
    content:
      "A good digital marketing partner should explain strategy in plain language, agree on measurable goals and provide transparent reporting. Ask how they handle content, technical SEO, ad testing, lead quality and communication. Avoid promises of guaranteed rankings and request examples of process rather than unsupported claims.",
    category: "Digital Marketing",
    publishedAt: new Date(),
  },
];

const categoryTechnologies: Record<string, string[]> = {
  "website-design-development": ["Next.js", "React", "TypeScript", "Tailwind CSS", "WordPress", "Node.js"],
  "ecommerce-development": ["Shopify", "WooCommerce", "Next.js", "Stripe", "PayPal", "Node.js"],
  "search-engine-optimization": ["Google Search Console", "Google Analytics", "Ahrefs", "Screaming Frog", "Schema.org"],
  "digital-marketing": ["Google Analytics", "HubSpot", "Mailchimp", "SEMrush", "Zapier"],
  "social-media-marketing": ["Meta Business Suite", "Instagram", "Facebook", "LinkedIn", "Canva", "CapCut"],
  "paid-advertising": ["Google Ads", "Meta Ads", "Google Analytics", "Looker Studio"],
  "branding-creative-design": ["Figma", "Adobe Illustrator", "Adobe Photoshop", "Canva"],
  "software-it-solutions": ["Node.js", "PostgreSQL", "REST APIs", "Docker", "AWS", "CI/CD"],
};

const defaultIndustries = ["Retail", "FMCG", "Healthcare", "Education", "Real Estate", "Hospitality", "Manufacturing", "Startups", "E-commerce"];

function serviceDetails(name: string, shortDescription: string, categorySlug = "") {
  const technologies = categoryTechnologies[categorySlug] ?? ["Next.js", "React", "TypeScript", "Node.js"];
  return {
    description: `${shortDescription} Tech Delice manages discovery, planning, execution, review and launch support for this service.`,
    features: [
      "Discovery and requirement mapping",
      `Tailored ${name.toLowerCase()} delivery`,
      "Quality review before handover",
      "Launch and post-launch support",
    ],
    benefits: [
      "Clear scope, timeline and pricing",
      "Dedicated point of contact",
      "Measurable outcomes and reporting",
      "Optional ongoing support plans",
    ],
    scopeOfWork: [
      "Kickoff and discovery workshop",
      "Strategy and planning",
      "Execution and delivery",
      "Review and revision cycles",
      "Launch, handover and support",
    ],
    technologies,
    industries: defaultIndustries,
  };
}

const packageSeeds = [
  {
    slug: "business-website-essential",
    serviceSlug: "website-design-development-website-development",
    name: "Business Website Essential",
    originalPrice: 39999,
    price: 29999,
    billingCycle: "one_time",
    duration: "3-4 weeks",
    deliveryTimeline: "4 weeks",
    revisions: 2,
    badge: "Starter",
    isPopular: false,
    isFeatured: true,
    customQuote: false,
    sortOrder: 1,
    includedFeatures: ["Up to 6 pages", "Mobile responsive design", "Contact/enquiry form", "Basic SEO setup", "2 revision rounds"],
    excludedFeatures: ["E-commerce functionality", "Custom integrations", "Copywriting"],
  },
  {
    slug: "business-website-growth",
    serviceSlug: "website-design-development-website-development",
    name: "Business Website Growth",
    originalPrice: 79999,
    price: 59999,
    billingCycle: "one_time",
    duration: "5-7 weeks",
    deliveryTimeline: "6 weeks",
    revisions: 3,
    badge: "Most Popular",
    isPopular: true,
    isFeatured: true,
    customQuote: false,
    sortOrder: 2,
    includedFeatures: ["Up to 12 pages", "Advanced UI/UX design", "CMS integration", "SEO foundation", "Analytics setup", "3 revision rounds"],
    excludedFeatures: ["E-commerce functionality", "Custom web applications"],
  },
  {
    slug: "ecommerce-store-starter",
    serviceSlug: "ecommerce-development-e-commerce-development",
    name: "E-commerce Store Starter",
    originalPrice: 149999,
    price: 119999,
    billingCycle: "one_time",
    duration: "6-8 weeks",
    deliveryTimeline: "7 weeks",
    revisions: 3,
    badge: "Commerce",
    isPopular: false,
    isFeatured: true,
    customQuote: false,
    sortOrder: 3,
    includedFeatures: ["Up to 100 products", "Payment gateway setup", "Shipping configuration", "Order management", "Mobile responsive store"],
    excludedFeatures: ["Custom ERP integration", "Multi-vendor marketplace"],
  },
  {
    slug: "seo-starter-monthly",
    serviceSlug: "search-engine-optimization-search-engine-optimization",
    name: "SEO Starter",
    originalPrice: 19999,
    price: 14999,
    billingCycle: "monthly",
    duration: "Monthly",
    deliveryTimeline: "Ongoing",
    revisions: 0,
    badge: "Monthly",
    isPopular: false,
    isFeatured: false,
    customQuote: false,
    sortOrder: 4,
    includedFeatures: ["Keyword research (20 keywords)", "On-page optimization", "Monthly report", "Google Business Profile setup"],
    excludedFeatures: ["Link building", "Content writing"],
  },
  {
    slug: "seo-growth-monthly",
    serviceSlug: "search-engine-optimization-search-engine-optimization",
    name: "SEO Growth",
    originalPrice: 39999,
    price: 29999,
    billingCycle: "monthly",
    duration: "Monthly",
    deliveryTimeline: "Ongoing",
    revisions: 0,
    badge: "Most Popular",
    isPopular: true,
    isFeatured: true,
    customQuote: false,
    sortOrder: 5,
    includedFeatures: ["Keyword strategy (60 keywords)", "On-page + technical SEO", "2 blog posts/month", "Link building (5/mo)", "Monthly strategy call"],
    excludedFeatures: ["Paid advertising management"],
  },
  {
    slug: "smm-starter-monthly",
    serviceSlug: "social-media-marketing-social-media-marketing",
    name: "Social Media Starter",
    originalPrice: 17999,
    price: 12999,
    billingCycle: "monthly",
    duration: "Monthly",
    deliveryTimeline: "Ongoing",
    revisions: 1,
    badge: "Monthly",
    isPopular: false,
    isFeatured: false,
    customQuote: false,
    sortOrder: 6,
    includedFeatures: ["2 platforms", "12 posts/month", "Monthly report", "Community monitoring"],
    excludedFeatures: ["Paid ad spend", "Influencer marketing"],
  },
  {
    slug: "smm-growth-monthly",
    serviceSlug: "social-media-marketing-social-media-management",
    name: "Social Media Growth",
    originalPrice: 34999,
    price: 24999,
    billingCycle: "monthly",
    duration: "Monthly",
    deliveryTimeline: "Ongoing",
    revisions: 2,
    badge: "Most Popular",
    isPopular: true,
    isFeatured: true,
    customQuote: false,
    sortOrder: 7,
    includedFeatures: ["3 platforms", "20 posts/month + reels", "Ad creatives", "Monthly strategy call", "Competitor tracking"],
    excludedFeatures: ["Ad spend management"],
  },
  {
    slug: "google-ads-management",
    serviceSlug: "paid-advertising-google-ads",
    name: "Google Ads Management",
    originalPrice: 24999,
    price: 19999,
    billingCycle: "monthly",
    duration: "Monthly",
    deliveryTimeline: "Ongoing",
    revisions: 0,
    badge: "Ads",
    isPopular: false,
    isFeatured: false,
    customQuote: false,
    sortOrder: 8,
    includedFeatures: ["Campaign setup & structure", "Keyword & ad copy management", "Weekly optimization", "Monthly performance report"],
    excludedFeatures: ["Ad spend (billed separately)", "Landing page development"],
  },
  {
    slug: "landing-page-design",
    serviceSlug: "website-design-development-landing-page-design",
    name: "Landing Page Design",
    originalPrice: 29999,
    price: 19999,
    billingCycle: "one_time",
    duration: "2-3 weeks",
    deliveryTimeline: "3 weeks",
    revisions: 2,
    badge: "Conversion",
    isPopular: false,
    isFeatured: false,
    customQuote: false,
    sortOrder: 9,
    includedFeatures: ["Conversion-focused layout", "Mobile responsive", "Form integration", "Basic analytics setup"],
    excludedFeatures: ["Copywriting", "A/B testing setup"],
  },
  {
    slug: "brand-identity-package",
    serviceSlug: "branding-creative-design-brand-identity",
    name: "Brand Identity Package",
    originalPrice: 74999,
    price: 54999,
    billingCycle: "one_time",
    duration: "4-5 weeks",
    deliveryTimeline: "5 weeks",
    revisions: 3,
    badge: "Branding",
    isPopular: true,
    isFeatured: true,
    customQuote: false,
    sortOrder: 10,
    includedFeatures: ["Logo design (3 concepts)", "Color & typography system", "Brand guidelines document", "Social media kit", "Business card design"],
    excludedFeatures: ["Website design", "Packaging design"],
  },
  {
    slug: "logo-design-basic",
    serviceSlug: "branding-creative-design-logo-design",
    name: "Logo Design Basic",
    originalPrice: 14999,
    price: 9999,
    billingCycle: "one_time",
    duration: "1-2 weeks",
    deliveryTimeline: "2 weeks",
    revisions: 2,
    badge: "Logo",
    isPopular: false,
    isFeatured: false,
    customQuote: false,
    sortOrder: 11,
    includedFeatures: ["3 logo concepts", "2 revision rounds", "Print & digital files", "Social media avatar"],
    excludedFeatures: ["Brand guidelines", "Stationery design"],
  },
  {
    slug: "custom-package",
    serviceSlug: null,
    name: "Custom Growth Package",
    originalPrice: 0,
    price: 0,
    billingCycle: "custom_quote",
    duration: "Custom",
    deliveryTimeline: "Custom",
    revisions: 0,
    badge: "Custom",
    isPopular: false,
    isFeatured: false,
    customQuote: true,
    sortOrder: 99,
    includedFeatures: ["Tailored scope of work", "Dedicated strategy call", "Milestone-based delivery", "Custom reporting"],
    excludedFeatures: [],
  },
];

const offerSeeds = [
  {
    slug: "launch-offer-2026",
    name: "Launch Offer 2026",
    description: "Flat discount on all eligible packages for new clients.",
    type: "percentage",
    value: 15,
    couponCode: "TECH15",
    scope: "website",
    serviceId: null,
    startDate: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
    endDate: new Date(Date.now() + 45 * 24 * 60 * 60 * 1000),
    isActive: true,
    status: "active",
    showCountdown: true,
    showPopup: false,
    popupLocation: "sitewide",
    bannerTitle: "15% off new client projects",
    bannerDescription: "Use coupon TECH15 on eligible packages. Valid for a limited time.",
    terms: "Cannot be combined with other offers unless stacking is enabled.",
    allowStacking: false,
  },
  {
    slug: "seo-growth-offer",
    name: "SEO Growth Offer",
    description: "Discount on SEO Growth monthly plans for the first 3 months.",
    type: "percentage",
    value: 20,
    couponCode: "SEOGROW20",
    scope: "service",
    serviceId: "search-engine-optimization-search-engine-optimization",
    startDate: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
    endDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
    isActive: true,
    status: "active",
    showCountdown: true,
    showPopup: false,
    popupLocation: "pricing",
    bannerTitle: "20% off SEO Growth plans",
    bannerDescription: "Applied to the first billing cycle of SEO Growth.",
    terms: "First month only. Renews at standard pricing.",
    allowStacking: false,
  },
];

const portfolioSeeds = [
  {
    slug: "northpeak-retail-ecommerce",
    title: "NorthPeak Retail — E-commerce Store",
    category: "ecommerce",
    description: "A Shopify storefront with streamlined checkout and product discovery for a retail brand.",
    projectUrl: "",
    results: "Improved mobile checkout completion and faster product page loads.",
    isFeatured: true,
    sortOrder: 1,
  },
  {
    slug: "medplus-clinic-website",
    title: "MedPlus Clinic — Healthcare Website",
    category: "websites",
    description: "A trustworthy corporate website with appointment enquiry and service pages for a clinic.",
    projectUrl: "",
    results: "Clearer service presentation and more qualified appointment enquiries.",
    isFeatured: true,
    sortOrder: 2,
  },
  {
    slug: "urbanbites-seo",
    title: "UrbanBites — Local SEO Program",
    category: "seo",
    description: "Local SEO for a multi-location restaurant brand including listings and review strategy.",
    projectUrl: "",
    results: "Stronger local visibility and more calls/directions requests.",
    isFeatured: false,
    sortOrder: 3,
  },
  {
    slug: "fitlife-studio-branding",
    title: "FitLife Studio — Brand Identity",
    category: "branding",
    description: "Logo, color system and social creatives for a fitness studio.",
    projectUrl: "",
    results: "Consistent brand presence across web and social channels.",
    isFeatured: false,
    sortOrder: 4,
  },
  {
    slug: "eduspark-academy-website",
    title: "EduSpark Academy — Corporate Website",
    category: "websites",
    description: "Corporate website with course listings, lead capture and admissions enquiry flow.",
    projectUrl: "",
    results: "Structured admissions pipeline and easier content updates.",
    isFeatured: true,
    sortOrder: 5,
  },
  {
    slug: "craftbrew-social",
    title: "Craft Brew Co. — Social Media Management",
    category: "social-media",
    description: "Monthly content, reels and community management for a beverage brand.",
    projectUrl: "",
    results: "Steady posting cadence and improved engagement rates.",
    isFeatured: false,
    sortOrder: 6,
  },
];

const caseStudySeeds = [
  {
    slug: "retail-ecommerce-replatform",
    title: "Helping a retail brand migrate to a faster e-commerce store",
    clientName: "Retail client",
    industry: "Retail",
    challenge: "The previous store was slow on mobile, hard to update and leaking checkout drop-offs.",
    strategy: "Rebuilt the storefront on Shopify with improved information architecture, faster templates and a simplified checkout.",
    results: "Faster page loads, cleaner product organization and a more reliable checkout experience.",
    projectSlug: "northpeak-retail-ecommerce",
    publishedAt: new Date(Date.now() - 20 * 24 * 60 * 60 * 1000),
  },
  {
    slug: "clinic-lead-generation-website",
    title: "Turning a clinic website into an enquiry channel",
    clientName: "Healthcare client",
    industry: "Healthcare",
    challenge: "Prospective patients could not easily find services or request appointments.",
    strategy: "Reorganized service pages, added clear CTAs and introduced a structured enquiry form with follow-up tracking.",
    results: "More complete enquiries and a clearer path from service discovery to contact.",
    projectSlug: "medplus-clinic-website",
    publishedAt: new Date(Date.now() - 12 * 24 * 60 * 60 * 1000),
  },
  {
    slug: "restaurant-local-seo-growth",
    title: "Growing local visibility for a restaurant group",
    clientName: "Hospitality client",
    industry: "Hospitality",
    challenge: "Locations were inconsistently listed and missing from local search results.",
    strategy: "Unified business listings, improved local page content and built a review generation routine.",
    results: "More consistent local listings and improved discovery for location-based searches.",
    projectSlug: "urbanbites-seo",
    publishedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
  },
];

const teamSeeds = [
  { name: "Tech Delice Team", role: "Founder & Strategy", bio: "Leads strategy, client partnerships and overall delivery quality.", sortOrder: 1 },
  { name: "Delivery Lead", role: "Project Management", bio: "Coordinates timelines, communication and quality across projects.", sortOrder: 2 },
  { name: "Design Lead", role: "Design & Branding", bio: "Owns UI/UX, brand identity and creative direction.", sortOrder: 3 },
  { name: "Growth Lead", role: "SEO & Marketing", bio: "Leads SEO, ads and performance marketing programs.", sortOrder: 4 },
];

const extraSettingRows = [
  { key: "technologies", value: ["Next.js", "React", "TypeScript", "Node.js", "WordPress", "Shopify", "WooCommerce", "Tailwind CSS", "PostgreSQL", "Google Analytics", "Google Ads", "Meta Ads"] },
  { key: "industries", value: defaultIndustries },
  {
    key: "ctas",
    value: {
      consultation: "/contact?service=consultation",
      audit: "/website-audit",
      quote: "/contact?intent=quote",
      proposal: "/contact?intent=proposal",
      experts: "/contact?intent=experts",
    },
  },
];

async function main() {
  const existingAdmin = await prisma.adminUser.findFirst({ select: { id: true } });
  if (existingAdmin) {
    console.log("Database already has an admin user; skipping initial seed.");
    return;
  }

  const email = process.env.ADMIN_EMAIL?.trim();
  const password = process.env.ADMIN_PASSWORD;
  if (!email || !password) {
    throw new Error("Set ADMIN_EMAIL and ADMIN_PASSWORD in the production environment before the initial seed.");
  }

  for (const role of roles) {
    await prisma.role.upsert({
      where: { name: role.name },
      update: { description: role.description, permissions: role.permissions },
      create: role,
    });
  }

  const superAdminRole = await prisma.role.findUniqueOrThrow({ where: { name: "Super Admin" } });
  const passwordHash = await bcrypt.hash(password, 10);

  await prisma.adminUser.upsert({
    where: { email },
    update: { name: "Tech Delice Admin", passwordHash, roleId: superAdminRole.id, isActive: true },
    create: {
      name: "Tech Delice Admin",
      email,
      passwordHash,
      roleId: superAdminRole.id,
      isActive: true,
    },
  });

  const settingRows = [
    { key: "companyName", value: "Tech Delice" },
    { key: "tagline", value: "Built on Trust. Driven by Performance." },
    { key: "phone", value: process.env.COMPANY_PHONE ?? "" },
    { key: "email", value: process.env.COMPANY_EMAIL ?? "" },
    { key: "whatsapp", value: process.env.WHATSAPP_NUMBER ?? "" },
    { key: "address", value: "" },
    { key: "announcement", value: "" },
    { key: "announcementLink", value: "" },
    { key: "offerText", value: "" },
    { key: "stats", value: [] },
    { key: "social", value: { facebook: "", instagram: "", linkedin: "", twitter: "", youtube: "" } },
  ];

  for (const row of [...settingRows, ...extraSettingRows]) {
    await prisma.websiteSetting.upsert({
      where: { key: row.key },
      update: { value: row.value, group: "general" },
      create: { key: row.key, value: row.value, group: "general" },
    });
  }

  const serviceIds = new Map<string, string>();
  let categorySort = 0;
  for (const category of categorySeeds) {
    const createdCategory = await prisma.serviceCategory.upsert({
      where: { slug: category.slug },
      update: {
        name: category.name,
        description: category.description,
        isActive: true,
        showInMenu: true,
        sortOrder: categorySort,
      },
      create: {
        name: category.name,
        slug: category.slug,
        description: category.description,
        sortOrder: categorySort,
        isActive: true,
        showInMenu: true,
      },
    });

    let serviceSort = 0;
    for (const [name, shortDescription] of category.services) {
      const slug = `${category.slug}-${name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}`;
      const details = serviceDetails(name, shortDescription, category.slug);
      const serviceRecord = await prisma.service.upsert({
        where: { slug },
        update: {
          name,
          shortDescription,
          description: details.description,
          features: details.features,
          benefits: details.benefits,
          scopeOfWork: details.scopeOfWork,
          technologies: details.technologies,
          industries: details.industries,
          status: "published",
          showInMenu: true,
          publishedAt: new Date(),
          sortOrder: serviceSort,
        },
        create: {
          categoryId: createdCategory.id,
          name,
          slug,
          shortDescription,
          description: details.description,
          features: details.features,
          benefits: details.benefits,
          scopeOfWork: details.scopeOfWork,
          technologies: details.technologies,
          industries: details.industries,
          status: "published",
          showInMenu: true,
          publishedAt: new Date(),
          sortOrder: serviceSort,
        },
      });
      serviceIds.set(slug, serviceRecord.id);
      serviceSort += 1;
    }
    categorySort += 1;
  }

  for (const page of pageSeeds) {
    await prisma.page.upsert({
      where: { slug: page.slug },
      update: { title: page.title, content: page.content, status: "published" },
      create: { slug: page.slug, title: page.title, content: page.content, status: "published" },
    });
  }

  const faqCount = await prisma.fAQ.count();
  if (faqCount === 0) {
    await prisma.fAQ.createMany({
      data: faqSeeds.map((faq, index) => ({ ...faq, sortOrder: index, isActive: true })),
    });
  }

  for (const blog of blogSeeds) {
    await prisma.blog.upsert({
      where: { slug: blog.slug },
      update: {
        title: blog.title,
        excerpt: blog.excerpt,
        content: blog.content,
        category: blog.category,
        status: "published",
        publishedAt: blog.publishedAt,
      },
      create: {
        title: blog.title,
        slug: blog.slug,
        excerpt: blog.excerpt,
        content: blog.content,
        category: blog.category,
        status: "published",
        publishedAt: blog.publishedAt,
        author: "Tech Delice Team",
      },
    });
  }

  for (const pkg of packageSeeds) {
    const serviceId = pkg.serviceSlug ? serviceIds.get(pkg.serviceSlug) ?? null : null;
    await prisma.package.upsert({
      where: { slug: pkg.slug },
      update: {
        serviceId,
        name: pkg.name,
        description: pkg.customQuote ? "Tailored package based on your requirements." : undefined,
        originalPrice: pkg.originalPrice,
        price: pkg.price,
        billingCycle: pkg.billingCycle,
        duration: pkg.duration,
        deliveryTimeline: pkg.deliveryTimeline,
        revisions: pkg.revisions,
        badge: pkg.badge,
        isPopular: pkg.isPopular,
        isFeatured: pkg.isFeatured,
        customQuote: pkg.customQuote,
        includedFeatures: pkg.includedFeatures,
        excludedFeatures: pkg.excludedFeatures,
        sortOrder: pkg.sortOrder,
        isActive: true,
      },
      create: {
        serviceId,
        name: pkg.name,
        slug: pkg.slug,
        description: pkg.customQuote ? "Tailored package based on your requirements." : null,
        originalPrice: pkg.originalPrice,
        price: pkg.price,
        currency: "INR",
        billingCycle: pkg.billingCycle,
        duration: pkg.duration,
        deliveryTimeline: pkg.deliveryTimeline,
        revisions: pkg.revisions,
        badge: pkg.badge,
        isPopular: pkg.isPopular,
        isFeatured: pkg.isFeatured,
        customQuote: pkg.customQuote,
        includedFeatures: pkg.includedFeatures,
        excludedFeatures: pkg.excludedFeatures,
        sortOrder: pkg.sortOrder,
        isActive: true,
      },
    });
  }

  const seoServiceId = serviceIds.get("search-engine-optimization-search-engine-optimization") ?? null;
  for (const offer of offerSeeds) {
    await prisma.offer.upsert({
      where: { slug: offer.slug },
      update: { ...offer, serviceId: offer.scope === "service" ? seoServiceId : null },
      create: { ...offer, serviceId: offer.scope === "service" ? seoServiceId : null },
    });
  }

  const projectIds = new Map<string, string>();
  for (const project of portfolioSeeds) {
    const record = await prisma.portfolioProject.upsert({
      where: { slug: project.slug },
      update: { ...project, status: "published" },
      create: { ...project, status: "published" },
    });
    projectIds.set(project.slug, record.id);
  }

  for (const study of caseStudySeeds) {
    await prisma.caseStudy.upsert({
      where: { slug: study.slug },
      update: {
        title: study.title,
        clientName: study.clientName,
        industry: study.industry,
        challenge: study.challenge,
        strategy: study.strategy,
        results: study.results,
        projectId: projectIds.get(study.projectSlug) ?? null,
        publishedAt: study.publishedAt,
      },
      create: {
        title: study.title,
        slug: study.slug,
        clientName: study.clientName,
        industry: study.industry,
        challenge: study.challenge,
        strategy: study.strategy,
        results: study.results,
        projectId: projectIds.get(study.projectSlug) ?? null,
        publishedAt: study.publishedAt,
      },
    });
  }

  for (const member of teamSeeds) {
    const existing = await prisma.teamMember.findFirst({ where: { name: member.name } });
    if (existing) {
      await prisma.teamMember.update({ where: { id: existing.id }, data: member });
    } else {
      await prisma.teamMember.create({ data: member });
    }
  }

  const testimonialCount = await prisma.testimonial.count();
  if (testimonialCount === 0) {
    await prisma.testimonial.createMany({
      data: [
        {
          clientName: "Business Owner",
          company: "Retail",
          rating: 5,
          content: "The team explained the process clearly and delivered the website on schedule.",
          isApproved: false,
          isFeatured: false,
          sortOrder: 1,
        },
        {
          clientName: "Marketing Manager",
          company: "Healthcare",
          rating: 5,
          content: "Reporting was transparent and the SEO work was easy to understand.",
          isApproved: false,
          isFeatured: false,
          sortOrder: 2,
        },
        {
          clientName: "Founder",
          company: "Startup",
          rating: 4,
          content: "Good communication throughout the project and responsive to feedback.",
          isApproved: false,
          isFeatured: false,
          sortOrder: 3,
        },
      ],
    });
  }

  const footerCount = await prisma.navigationMenu.count({ where: { location: "footer" } });
  if (footerCount === 0) {
    await prisma.navigationMenu.createMany({
      data: [
        { label: "About Us", url: "/about", location: "footer", sortOrder: 1 },
        { label: "Our Services", url: "/services", location: "footer", sortOrder: 2 },
        { label: "Portfolio", url: "/portfolio", location: "footer", sortOrder: 3 },
        { label: "Pricing", url: "/pricing", location: "footer", sortOrder: 4 },
        { label: "Case Studies", url: "/case-studies", location: "footer", sortOrder: 5 },
        { label: "Blog", url: "/blog", location: "footer", sortOrder: 6 },
        { label: "FAQs", url: "/faqs", location: "footer", sortOrder: 7 },
        { label: "Contact", url: "/contact", location: "footer", sortOrder: 8 },
        { label: "Privacy Policy", url: "/legal/privacy-policy", location: "legal", sortOrder: 1 },
        { label: "Terms & Conditions", url: "/legal/terms-and-conditions", location: "legal", sortOrder: 2 },
        { label: "Cancellation Policy", url: "/legal/cancellation-policy", location: "legal", sortOrder: 3 },
        { label: "Refund Policy", url: "/legal/refund-policy", location: "legal", sortOrder: 4 },
        { label: "Cookie Policy", url: "/legal/cookie-policy", location: "legal", sortOrder: 5 },
        { label: "Disclaimer", url: "/legal/disclaimer", location: "legal", sortOrder: 6 },
      ],
    });
  }

  console.log("Seed completed.");
  console.log(`Admin login: ${email}`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
