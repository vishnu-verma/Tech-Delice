import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  Building2,
  CheckCircle2,
  Code2,
  Handshake,
  Headset,
  Layers,
  LineChart,
  Megaphone,
  MessagesSquare,
  Palette,
  PenTool,
  Search,
  Settings,
  Share2,
  ShieldCheck,
  ShoppingBag,
  Target,
  Users,
  type LucideIcon,
} from "lucide-react";
import {
  getActiveOffers,
  getBlogs,
  getCaseStudies,
  getFaqs,
  getPackagesWithPrices,
  getPortfolioCategories,
  getPortfolioProjects,
  getServiceCategories,
  getSettings,
  getTestimonials,
  packageFeatures,
} from "@/lib/data";
import { formatDate, formatINR, toNumber } from "@/lib/utils";
import { ButtonLink, Card, Container, SectionHeading } from "@/components/site-ui";
import { FaqAccordion } from "@/components/faq-accordion";
import { OfferCountdown } from "@/components/offer-countdown";
import { PortfolioFilter, type PortfolioItem } from "@/components/portfolio-filter";
import { TestimonialSlider } from "@/components/testimonial-slider";

function categoryIcon(slug: string) {
  const icons: Record<string, LucideIcon> = {
    "website-design-development": Code2,
    "ecommerce-development": ShoppingBag,
    "search-engine-optimization": Search,
    "digital-marketing": Megaphone,
    "social-media-marketing": Share2,
    "paid-advertising": Target,
    "branding-creative-design": Palette,
    "software-it-solutions": Settings,
  };
  return icons[slug] ?? Layers;
}

const whyChoose = [
  { title: "Client-First Approach", description: "Every strategy starts with understanding your business goals and customers.", Icon: Users },
  { title: "Transparent Pricing", description: "Clear packages, honest quotes and no hidden costs.", Icon: BadgeCheck },
  { title: "Performance-Driven", description: "We focus on measurable outcomes like leads, traffic and revenue.", Icon: LineChart },
  { title: "Customized Solutions", description: "Tailored websites and campaigns built around your requirements.", Icon: PenTool },
  { title: "Professional Execution", description: "Structured process from discovery to launch and beyond.", Icon: ShieldCheck },
  { title: "Reliable Communication", description: "Timely updates, clear reporting and responsive support.", Icon: MessagesSquare },
  { title: "Dedicated Support", description: "Ongoing assistance for maintenance, optimization and growth.", Icon: Headset },
  { title: "Long-Term Partnerships", description: "We grow with your business through continuous improvement.", Icon: Handshake },
];

const processSteps = [
  { title: "Discovery", description: "Understand your business, audience and goals." },
  { title: "Planning", description: "Define scope, timeline and success metrics." },
  { title: "Strategy", description: "Build the roadmap for design, content and campaigns." },
  { title: "Design", description: "Create user-friendly interfaces and creatives." },
  { title: "Development", description: "Develop fast, secure and scalable solutions." },
  { title: "Execution", description: "Launch campaigns, websites and integrations." },
  { title: "Performance Tracking", description: "Measure results and optimize continuously." },
  { title: "Support", description: "Provide ongoing maintenance and improvements." },
];

const defaultTechnologies = ["Next.js", "React", "TypeScript", "Node.js", "WordPress", "Shopify", "WooCommerce", "Tailwind CSS", "PostgreSQL", "Google Analytics", "Google Ads", "Meta Ads"];
const defaultIndustries = ["Retail", "FMCG", "Healthcare", "Education", "Real Estate", "Hospitality", "Manufacturing", "Startups", "E-commerce"];

export default async function HomePage() {
  const [settings, categories, packages, portfolio, portfolioCategories, caseStudies, testimonials, faqs, blogs, offers] = await Promise.all([
    getSettings(),
    getServiceCategories(),
    getPackagesWithPrices(),
    getPortfolioProjects(),
    getPortfolioCategories(),
    getCaseStudies(),
    getTestimonials(),
    getFaqs(),
    getBlogs(),
    getActiveOffers(),
  ]);

  const sections = settings.sections ?? {};
  const stats = settings.stats ?? [];
  const hero = settings.hero ?? {};
  const technologies = (settings.technologies?.length ? settings.technologies : defaultTechnologies).slice(0, 12);
  const industries = (settings.industries?.length ? settings.industries : defaultIndustries).slice(0, 9);
  const featuredPackages = packages.filter((pkg) => pkg.isPopular || pkg.isFeatured).slice(0, 3);
  const pricingPackages = featuredPackages.length > 0 ? featuredPackages : packages.slice(0, 3);
  const homeFaqs = faqs.filter((faq) => !faq.serviceId).slice(0, 8);
  const portfolioItems: PortfolioItem[] = portfolio.slice(0, 9).map((project) => ({
    id: project.id,
    title: project.title,
    slug: project.slug,
    category: project.category,
    description: project.description,
    image: project.image,
    projectUrl: project.projectUrl,
    results: project.results,
    isFeatured: project.isFeatured,
  }));

  return (
    <>
      {sections.hero !== false ? (
        <section className="relative overflow-hidden bg-brand-dark text-white">
          <div className="absolute inset-0 bg-brand-gradient opacity-90" />
          <div className="absolute -right-24 top-10 h-72 w-72 rounded-full bg-brand-primary/30 blur-3xl" />
          <div className="absolute -left-20 bottom-0 h-64 w-64 rounded-full bg-brand-highlight/20 blur-3xl" />
          <Container className="relative grid items-center gap-10 py-16 sm:py-20 lg:grid-cols-2 lg:py-28">
            <div>
              {hero.eyebrow ? <p className="text-sm font-bold uppercase tracking-[0.2em] text-brand-highlight">{hero.eyebrow}</p> : null}
              <h1 className="mt-4 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">{hero.title}</h1>
              <p className="mt-5 max-w-xl text-lg leading-8 text-white/75">{hero.description}</p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <ButtonLink href={hero.primaryCta?.href || settings.ctas?.consultation || "/contact"} className="px-6 py-3.5 text-base">{hero.primaryCta?.label || "Get Free Consultation"}</ButtonLink>
                <ButtonLink href={hero.secondaryCta?.href || "/services"} variant="light" className="px-6 py-3.5 text-base">{hero.secondaryCta?.label || "Explore Our Services"}</ButtonLink>
                <ButtonLink href={hero.tertiaryCta?.href || "/website-audit"} variant="outline" className="border-white/40 px-6 py-3.5 text-base text-white hover:bg-white/10">{hero.tertiaryCta?.label || "Get Free Website Audit"}</ButtonLink>
              </div>
              <div className="mt-8 flex flex-wrap gap-3 text-sm text-white/70">
                <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5"><CheckCircle2 className="h-4 w-4 text-brand-highlight" /> Transparent Pricing</span>
                <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5"><CheckCircle2 className="h-4 w-4 text-brand-highlight" /> Performance Focused</span>
                <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5"><CheckCircle2 className="h-4 w-4 text-brand-highlight" /> Dedicated Support</span>
              </div>
            </div>

            <div className="relative">
              <div className="rounded-3xl border border-white/15 bg-white/10 p-6 backdrop-blur">
                <div className="rounded-2xl bg-white p-5 text-brand-heading shadow-2xl">
                  <div className="flex items-center gap-2">
                    <span className="h-3 w-3 rounded-full bg-red-400" />
                    <span className="h-3 w-3 rounded-full bg-yellow-400" />
                    <span className="h-3 w-3 rounded-full bg-green-400" />
                  </div>
                  <div className="mt-5 space-y-3">
                    <div className="h-3 w-2/3 rounded bg-brand-alt" />
                    <div className="h-3 w-1/2 rounded bg-brand-alt" />
                    <div className="grid grid-cols-3 gap-3 pt-2">
                      {[0, 1, 2].map((item) => (
                        <div key={item} className="rounded-xl border border-brand-border p-3">
                          <div className="h-8 w-8 rounded-lg bg-brand-highlight" />
                          <div className="mt-3 h-2 w-full rounded bg-brand-alt" />
                          <div className="mt-2 h-2 w-2/3 rounded bg-brand-alt" />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="mt-4 grid grid-cols-2 gap-3">
                  <div className="rounded-2xl bg-brand-primary/80 p-4 text-white">
                    <p className="text-2xl font-extrabold">Growth</p>
                    <p className="text-xs text-white/75">Driven by performance</p>
                  </div>
                  <div className="rounded-2xl bg-white/15 p-4 text-white backdrop-blur">
                    <p className="text-2xl font-extrabold">Trust</p>
                    <p className="text-xs text-white/75">Built on trust</p>
                  </div>
                </div>
              </div>
            </div>
          </Container>
        </section>
      ) : null}

      {sections.trust !== false && stats.length > 0 ? (
        <section className="border-b border-brand-border bg-white py-12">
          <Container>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
              {stats.map((stat) => (
                <Card key={stat.label} className="p-5 text-center">
                  <p className="text-3xl font-extrabold text-brand-primary">{stat.value}</p>
                  <p className="mt-2 text-sm font-semibold text-brand-heading">{stat.label}</p>
                  {stat.note ? <p className="mt-1 text-xs text-brand-secondary">{stat.note}</p> : null}
                </Card>
              ))}
            </div>
          </Container>
        </section>
      ) : null}

      {sections.about !== false ? (
        <section className="bg-brand-alt/50 py-16 sm:py-20">
          <Container className="grid items-center gap-10 lg:grid-cols-2">
            <div>
              <SectionHeading eyebrow="About Tech Delice" title="A digital partner focused on trust and performance" align="left" />
              <p className="mt-5 text-brand-secondary leading-7">
                Tech Delice is a digital technology and marketing company helping businesses build credible online presence, generate qualified leads and grow sustainably. We combine strategy, design, development and marketing into one accountable partnership.
              </p>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {["Client-first approach", "Transparent communication", "Performance tracking", "Long-term support"].map((item) => (
                  <li key={item} className="flex items-center gap-2 text-sm font-medium text-brand-heading">
                    <CheckCircle2 className="h-4 w-4 text-brand-primary" /> {item}
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                <ButtonLink href="/about" variant="secondary">Learn More About Us</ButtonLink>
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <Card className="bg-brand-gradient p-6 text-white">
                <BadgeCheck className="h-8 w-8 text-brand-highlight" />
                <h3 className="mt-4 font-heading text-lg font-bold">Our Vision</h3>
                <p className="mt-2 text-sm text-white/75">To become a trusted digital growth partner for ambitious businesses.</p>
              </Card>
              <Card className="p-6">
                <Target className="h-8 w-8 text-brand-primary" />
                <h3 className="mt-4 font-heading text-lg font-bold text-brand-heading">Our Mission</h3>
                <p className="mt-2 text-sm text-brand-secondary">Deliver measurable results through strategy, creativity and reliable execution.</p>
              </Card>
            </div>
          </Container>
        </section>
      ) : null}

      {sections.services !== false ? (
        <section className="py-16 sm:py-20">
          <Container>
            <SectionHeading eyebrow="Our Services" title="Digital solutions for every stage of growth" description="From websites and e-commerce to SEO, ads and branding — explore our service categories." />
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {categories.map((category) => {
                const Icon = categoryIcon(category.slug);
                return (
                  <Card key={category.id} className="group flex flex-col p-6 transition hover:-translate-y-1 hover:border-brand-primary/40 hover:shadow-lg">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-highlight text-brand-primary">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="mt-4 font-heading text-lg font-bold text-brand-heading">{category.name}</h3>
                    {category.description ? <p className="mt-2 line-clamp-2 text-sm text-brand-secondary">{category.description}</p> : null}
                    <p className="mt-3 text-xs font-semibold text-brand-secondary">{category.services.length} services</p>
                    <Link href={`/services#${category.slug}`} className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand-primary hover:underline">
                      Learn More <ArrowRight className="h-4 w-4" />
                    </Link>
                  </Card>
                );
              })}
            </div>
            <div className="mt-10 text-center">
              <ButtonLink href="/services" variant="secondary">View All Services</ButtonLink>
            </div>
          </Container>
        </section>
      ) : null}

      <section className="bg-brand-alt/50 py-16 sm:py-20">
        <Container>
          <SectionHeading eyebrow="Why Choose Us" title="Built on trust. Driven by performance." description="We operate as an extension of your team — accountable for strategy, execution and results." />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {whyChoose.map(({ title, description, Icon }) => (
              <Card key={title} className="p-6">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-primary/10 text-brand-primary">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-heading font-bold text-brand-heading">{title}</h3>
                <p className="mt-2 text-sm text-brand-secondary">{description}</p>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      {sections.pricing !== false ? (
        <section className="py-16 sm:py-20">
          <Container>
            <SectionHeading eyebrow="Pricing & Packages" title="Transparent packages for predictable growth" description="Explore featured packages or request a custom quote based on your scope." />
            {pricingPackages.length > 0 ? (
              <div className="mt-12 grid gap-6 lg:grid-cols-3">
                {pricingPackages.map((pkg) => {
                  const features = packageFeatures(pkg).slice(0, 5);
                  const discounted = pkg.discountPercent > 0;
                  return (
                    <Card key={pkg.id} className={`relative flex flex-col p-6 ${pkg.isPopular ? "border-brand-primary ring-2 ring-brand-primary/20" : ""}`}>
                      {pkg.isPopular ? <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-brand-primary px-3 py-1 text-xs font-bold text-white">Most Popular</span> : pkg.badge ? <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-brand-navy px-3 py-1 text-xs font-bold text-white">{pkg.badge}</span> : null}
                      <h3 className="font-heading text-xl font-bold text-brand-heading">{pkg.name}</h3>
                      {pkg.service?.name ? <p className="mt-1 text-sm text-brand-secondary">{pkg.service.name}</p> : null}
                      <div className="mt-4">
                        {discounted ? <p className="text-sm text-brand-secondary line-through">{formatINR(pkg.originalPriceNumber)}</p> : null}
                        <p className="text-3xl font-extrabold text-brand-heading">{formatINR(pkg.finalPrice)}{pkg.billingCycle && pkg.billingCycle !== "one_time" && pkg.billingCycle !== "custom_quote" ? <span className="text-sm font-medium text-brand-secondary">/{pkg.billingCycle.replace("_", " ")}</span> : null}</p>
                        {discounted ? <p className="mt-1 text-sm font-semibold text-green-600">Save {pkg.discountPercent}%{pkg.activeOffer ? ` · ${pkg.activeOffer.name}` : ""}</p> : null}
                      </div>
                      {pkg.duration ? <p className="mt-2 text-xs text-brand-secondary">Duration: {pkg.duration}</p> : null}
                      <ul className="mt-5 flex-1 space-y-2 text-sm text-brand-secondary">
                        {features.map((feature) => (
                          <li key={feature} className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-primary" />{feature}</li>
                        ))}
                      </ul>
                      <div className="mt-6 grid gap-2">
                        <ButtonLink href={`/contact?intent=quote${pkg.id ? `&packageId=${pkg.id}` : ""}`} className="w-full">Get Started</ButtonLink>
                        <ButtonLink href="/pricing" variant="outline" className="w-full">View Details</ButtonLink>
                      </div>
                    </Card>
                  );
                })}
              </div>
            ) : (
              <Card className="mx-auto mt-10 max-w-2xl p-8 text-center">
                <h3 className="font-heading text-xl font-bold text-brand-heading">Custom packages available</h3>
                <p className="mt-2 text-brand-secondary">Tell us about your goals and we will prepare a tailored proposal with transparent pricing.</p>
                <div className="mt-6"><ButtonLink href={settings.ctas?.quote || "/contact?intent=quote"}>Request Custom Quote</ButtonLink></div>
              </Card>
            )}
            <div className="mt-10 text-center">
              <ButtonLink href="/pricing" variant="secondary">View All Pricing</ButtonLink>
            </div>
          </Container>
        </section>
      ) : null}

      {sections.offers !== false && offers.length > 0 ? (
        <section className="bg-brand-dark py-14 text-white">
          <Container>
            <SectionHeading eyebrow="Latest Offers" title="Active promotions and discounts" dark />
            <div className="mt-10 grid gap-5 lg:grid-cols-2">
              {offers.slice(0, 2).map((offer) => (
                <Card key={offer.id} className="relative overflow-hidden bg-white/10 p-6 text-white backdrop-blur">
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-highlight">{offer.type === "percentage" ? `${toNumber(offer.value)}% off` : `${formatINR(offer.value)} off`}</p>
                  <h3 className="mt-2 font-heading text-2xl font-bold">{offer.bannerTitle || offer.name}</h3>
                  {offer.bannerDescription ? <p className="mt-2 text-sm text-white/70">{offer.bannerDescription}</p> : offer.description ? <p className="mt-2 text-sm text-white/70">{offer.description}</p> : null}
                  <div className="mt-4 flex flex-wrap items-center gap-4">
                    {offer.showCountdown ? <OfferCountdown endDate={offer.endDate.toISOString()} /> : <p className="text-sm text-white/70">Valid till {formatDate(offer.endDate)}</p>}
                    <Link href={`/contact?intent=offer&offerId=${offer.id}`} className="rounded-lg bg-white px-4 py-2 text-sm font-semibold text-brand-heading hover:bg-brand-alt">Claim Offer</Link>
                  </div>
                </Card>
              ))}
            </div>
          </Container>
        </section>
      ) : null}

      {sections.portfolio !== false ? (
        <section className="py-16 sm:py-20">
          <Container>
            <SectionHeading eyebrow="Our Work" title="Selected projects and results" description="Explore websites, e-commerce stores, SEO and brand work delivered for clients." />
            {portfolioItems.length > 0 ? (
              <div className="mt-12">
                <PortfolioFilter projects={portfolioItems} categories={["all", ...portfolioCategories.filter((category) => category !== "all")]} />
              </div>
            ) : (
              <Card className="mx-auto mt-10 max-w-2xl p-8 text-center">
                <p className="text-brand-secondary">Portfolio projects are being prepared. Check back soon or request a consultation to discuss similar work.</p>
                <div className="mt-6"><ButtonLink href={settings.ctas?.quote || "/contact?intent=quote"}>Request a Proposal</ButtonLink></div>
              </Card>
            )}
            <div className="mt-10 text-center">
              <ButtonLink href="/portfolio" variant="secondary">View Our Portfolio</ButtonLink>
            </div>
          </Container>
        </section>
      ) : null}

      {sections.process !== false ? (
        <section className="bg-brand-alt/50 py-16 sm:py-20">
          <Container>
            <SectionHeading eyebrow="Our Process" title="A clear path from idea to growth" description="A structured workflow that keeps projects organized, transparent and measurable." />
            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {processSteps.map((step, index) => (
                <Card key={step.title} className="relative p-6">
                  <span className="absolute right-5 top-5 text-4xl font-extrabold text-brand-highlight">{String(index + 1).padStart(2, "0")}</span>
                  <h3 className="font-heading font-bold text-brand-heading">{step.title}</h3>
                  <p className="mt-2 text-sm text-brand-secondary">{step.description}</p>
                </Card>
              ))}
            </div>
          </Container>
        </section>
      ) : null}

      {sections.technologies !== false ? (
        <section className="py-14">
          <Container>
            <SectionHeading eyebrow="Technologies" title="Tools and platforms we work with" />
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              {technologies.map((tech) => (
                <span key={tech} className="rounded-full border border-brand-border bg-white px-4 py-2 text-sm font-semibold text-brand-heading">{tech}</span>
              ))}
            </div>
          </Container>
        </section>
      ) : null}

      {sections.industries !== false ? (
        <section className="bg-brand-alt/50 py-16">
          <Container>
            <SectionHeading eyebrow="Industries" title="Industries we serve" description="Practical digital strategies for different business sectors." />
            <div className="mt-10 grid gap-4 sm:grid-cols-3 lg:grid-cols-3">
              {industries.map((industry) => (
                <Card key={industry} className="flex items-center gap-3 p-5">
                  <Building2 className="h-5 w-5 shrink-0 text-brand-primary" />
                  <span className="font-semibold text-brand-heading">{industry}</span>
                </Card>
              ))}
            </div>
          </Container>
        </section>
      ) : null}

      {sections.caseStudies !== false && caseStudies.length > 0 ? (
        <section className="py-16 sm:py-20">
          <Container>
            <SectionHeading eyebrow="Case Studies" title="Real challenges, practical strategies, verified results" />
            <div className="mt-12 grid gap-6 lg:grid-cols-3">
              {caseStudies.slice(0, 3).map((study) => (
                <Card key={study.id} className="flex flex-col p-6">
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-brand-primary">{study.industry || study.clientName || "Case Study"}</p>
                  <h3 className="mt-2 font-heading text-xl font-bold text-brand-heading">{study.title}</h3>
                  {study.challenge ? <p className="mt-3 text-sm text-brand-secondary"><span className="font-semibold text-brand-heading">Challenge:</span> {study.challenge}</p> : null}
                  {study.results ? <p className="mt-2 text-sm text-brand-secondary"><span className="font-semibold text-brand-heading">Results:</span> {study.results}</p> : null}
                  <Link href={`/case-studies/${study.slug}`} className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand-primary hover:underline">Read case study <ArrowRight className="h-4 w-4" /></Link>
                </Card>
              ))}
            </div>
            <div className="mt-10 text-center"><ButtonLink href="/case-studies" variant="secondary">View Case Studies</ButtonLink></div>
          </Container>
        </section>
      ) : null}

      {sections.testimonials !== false && testimonials.length > 0 ? (
        <section className="bg-brand-alt/50 py-16 sm:py-20">
          <Container>
            <SectionHeading eyebrow="Testimonials" title="What clients say about working with us" />
            <div className="mt-12">
              <TestimonialSlider items={testimonials.map((item) => ({ id: item.id, clientName: item.clientName, company: item.company, rating: item.rating, content: item.content }))} />
            </div>
            <div className="mt-8 text-center"><ButtonLink href="/testimonials" variant="ghost">View all testimonials</ButtonLink></div>
          </Container>
        </section>
      ) : null}

      {sections.faqs !== false && homeFaqs.length > 0 ? (
        <section className="py-16 sm:py-20">
          <Container className="max-w-4xl">
            <SectionHeading eyebrow="FAQs" title="Frequently asked questions" description="Quick answers about working with Tech Delice." />
            <div className="mt-10">
              <FaqAccordion items={homeFaqs.map((faq) => ({ question: faq.question, answer: faq.answer, category: faq.category }))} />
            </div>
            <div className="mt-8 text-center"><ButtonLink href="/faqs" variant="secondary">View all FAQs</ButtonLink></div>
          </Container>
        </section>
      ) : null}

      {sections.blogs !== false && blogs.length > 0 ? (
        <section className="py-16 sm:py-20">
          <Container>
            <SectionHeading eyebrow="Blog & Insights" title="Latest articles and resources" description="Practical guidance on websites, SEO, marketing and technology." />
            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {blogs.slice(0, 3).map((blog) => (
                <Card key={blog.id} className="flex flex-col overflow-hidden">
                  {blog.featuredImage ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={blog.featuredImage} alt={blog.title} className="aspect-[16/9] w-full object-cover" />
                  ) : (
                    <div className="flex aspect-[16/9] items-center justify-center bg-brand-gradient text-white"><PenTool className="h-10 w-10 opacity-60" /></div>
                  )}
                  <div className="flex flex-1 flex-col p-5">
                    {blog.category ? <p className="text-xs font-bold uppercase tracking-[0.14em] text-brand-primary">{blog.category}</p> : null}
                    <h3 className="mt-2 font-heading text-lg font-bold text-brand-heading">{blog.title}</h3>
                    {blog.excerpt ? <p className="mt-2 line-clamp-3 text-sm text-brand-secondary">{blog.excerpt}</p> : null}
                    <div className="mt-4 flex items-center justify-between text-xs text-brand-secondary">
                      <span>{blog.author || "Tech Delice"}</span>
                      <span>{formatDate(blog.publishedAt)}</span>
                    </div>
                    <Link href={`/blog/${blog.slug}`} className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand-primary hover:underline">Read More <ArrowRight className="h-4 w-4" /></Link>
                  </div>
                </Card>
              ))}
            </div>
            <div className="mt-10 text-center"><ButtonLink href="/blog" variant="secondary">View All Articles</ButtonLink></div>
          </Container>
        </section>
      ) : null}

      {sections.finalCta !== false ? (
        <section className="bg-brand-gradient py-16 text-white sm:py-20">
          <Container className="text-center">
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Ready to Transform Your Digital Presence?</h2>
            <p className="mx-auto mt-4 max-w-2xl text-white/75">Book a free consultation and get a clear plan for your website, SEO or marketing growth.</p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <ButtonLink href={settings.ctas?.consultation || "/contact"} className="bg-white px-6 py-3.5 text-base text-brand-heading hover:bg-brand-alt">Schedule Free Consultation</ButtonLink>
              <ButtonLink href={settings.ctas?.proposal || "/contact?intent=proposal"} variant="outline" className="border-white/40 px-6 py-3.5 text-base text-white hover:bg-white/10">Request a Proposal</ButtonLink>
              <ButtonLink href={settings.ctas?.experts || "/contact?intent=experts"} variant="light" className="px-6 py-3.5 text-base">Talk to Our Experts</ButtonLink>
            </div>
          </Container>
        </section>
      ) : null}
    </>
  );
}
