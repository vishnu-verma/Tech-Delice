import Link from "next/link";
import { ChevronDown, Mail, Phone } from "lucide-react";
import { getServiceCategories, getSettings } from "@/lib/data";
import { Logo } from "@/components/logo";
import { MobileNav, type NavCategory } from "@/components/mobile-nav";
import { SocialIcon } from "@/components/social-icon";

function socialLinks(settings: Awaited<ReturnType<typeof getSettings>>) {
  const social = settings.social ?? {};
  const items = [
    { key: "facebook", label: "Facebook", href: social.facebook },
    { key: "instagram", label: "Instagram", href: social.instagram },
    { key: "linkedin", label: "LinkedIn", href: social.linkedin },
    { key: "twitter", label: "X", href: social.twitter },
    { key: "youtube", label: "YouTube", href: social.youtube },
  ].filter((item) => item.href);
  return items;
}

export async function SiteHeader() {
  const [settings, categories] = await Promise.all([getSettings(), getServiceCategories()]);
  const navCategories: NavCategory[] = categories.map((category) => ({
    name: category.name,
    slug: category.slug,
    description: category.description,
    services: category.services.map((service) => ({
      name: service.name,
      slug: service.slug,
      shortDescription: service.shortDescription,
    })),
  }));
  const socials = socialLinks(settings);
  const ctas = settings.ctas ?? { consultation: "/contact", audit: "/website-audit", quote: "/contact?intent=quote" };

  return (
    <header className="sticky top-0 z-50 border-b border-brand-border bg-white/95 backdrop-blur">
      {(settings.announcement || settings.offerText) ? (
        <div className="bg-brand-gradient text-white">
          <div className="mx-auto flex max-w-7xl items-center justify-center gap-3 px-4 py-2 text-center text-xs sm:text-sm">
            {settings.offerText ? <span className="font-semibold">{settings.offerText}</span> : null}
            {settings.announcement ? (
              <Link href={settings.announcementLink || "#"} className="underline-offset-2 hover:underline">
                {settings.announcement}
              </Link>
            ) : null}
          </div>
        </div>
      ) : null}

      <div className="border-b border-brand-border bg-brand-alt/60">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2 text-xs text-brand-secondary sm:text-sm">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            {settings.phone ? (
              <a href={`tel:${settings.phone.replace(/[^+\d]/g, "")}`} className="inline-flex items-center gap-1.5 hover:text-brand-primary">
                <Phone className="h-3.5 w-3.5" /> {settings.phone}
              </a>
            ) : null}
            {settings.email ? (
              <a href={`mailto:${settings.email}`} className="hidden items-center gap-1.5 hover:text-brand-primary sm:inline-flex">
                <Mail className="h-3.5 w-3.5" /> {settings.email}
              </a>
            ) : null}
          </div>
          <div className="flex items-center gap-2">
            <span className="hidden text-xs font-medium text-brand-secondary md:inline">{settings.tagline}</span>
            {socials.map(({ key, label, href }) => (
              <a key={key} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="rounded-full p-1.5 text-brand-secondary hover:bg-white hover:text-brand-primary">
                <SocialIcon name={key} className="h-3.5 w-3.5" />
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3">
        <Link href="/" aria-label="Tech Delice home">
          <Logo size="md" />
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary navigation">
          <Link href="/" className="rounded-lg px-3 py-2 text-sm font-semibold text-brand-heading hover:bg-brand-alt">Home</Link>

          <div className="group relative">
            <button type="button" className="inline-flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-semibold text-brand-heading hover:bg-brand-alt">
              Services <ChevronDown className="h-4 w-4 transition group-hover:rotate-180" />
            </button>
            <div className="invisible absolute left-0 top-full w-[720px] translate-y-2 rounded-2xl border border-brand-border bg-white p-5 opacity-0 shadow-2xl transition group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
              <div className="grid grid-cols-3 gap-5">
                {navCategories.map((category) => (
                  <div key={category.slug}>
                    <Link href={`/services#${category.slug}`} className="block text-sm font-bold text-brand-heading hover:text-brand-primary">
                      {category.name}
                    </Link>
                    <ul className="mt-2 space-y-1">
                      {category.services.slice(0, 6).map((service) => (
                        <li key={service.slug}>
                          <Link href={`/services/${service.slug}`} className="block rounded-md px-2 py-1 text-xs text-brand-secondary hover:bg-brand-alt hover:text-brand-primary">
                            {service.name}
                          </Link>
                        </li>
                      ))}
                      {category.services.length > 6 ? (
                        <li>
                          <Link href={`/services#${category.slug}`} className="block px-2 py-1 text-xs font-semibold text-brand-primary hover:underline">View all</Link>
                        </li>
                      ) : null}
                    </ul>
                  </div>
                ))}
              </div>
              <div className="mt-4 flex items-center justify-between border-t border-brand-border pt-4">
                <p className="text-xs text-brand-secondary">Explore all digital growth services.</p>
                <Link href="/services" className="text-sm font-semibold text-brand-primary hover:underline">View all services</Link>
              </div>
            </div>
          </div>

          <div className="group relative">
            <button type="button" className="inline-flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-semibold text-brand-heading hover:bg-brand-alt">
              Our Work <ChevronDown className="h-4 w-4 transition group-hover:rotate-180" />
            </button>
            <div className="invisible absolute left-0 top-full w-56 translate-y-2 rounded-2xl border border-brand-border bg-white p-3 opacity-0 shadow-2xl transition group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
              <Link href="/portfolio" className="block rounded-lg px-3 py-2 text-sm text-brand-text hover:bg-brand-alt">Portfolio</Link>
              <Link href="/case-studies" className="block rounded-lg px-3 py-2 text-sm text-brand-text hover:bg-brand-alt">Case Studies</Link>
              <Link href="/testimonials" className="block rounded-lg px-3 py-2 text-sm text-brand-text hover:bg-brand-alt">Testimonials</Link>
            </div>
          </div>

          <Link href="/pricing" className="rounded-lg px-3 py-2 text-sm font-semibold text-brand-heading hover:bg-brand-alt">Pricing</Link>

          <div className="group relative">
            <button type="button" className="inline-flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-semibold text-brand-heading hover:bg-brand-alt">
              Company <ChevronDown className="h-4 w-4 transition group-hover:rotate-180" />
            </button>
            <div className="invisible absolute left-0 top-full w-52 translate-y-2 rounded-2xl border border-brand-border bg-white p-3 opacity-0 shadow-2xl transition group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
              <Link href="/about" className="block rounded-lg px-3 py-2 text-sm text-brand-text hover:bg-brand-alt">About Us</Link>
              <Link href="/why-choose-us" className="block rounded-lg px-3 py-2 text-sm text-brand-text hover:bg-brand-alt">Why Choose Us</Link>
              <Link href="/team" className="block rounded-lg px-3 py-2 text-sm text-brand-text hover:bg-brand-alt">Our Team</Link>
              <Link href="/careers" className="block rounded-lg px-3 py-2 text-sm text-brand-text hover:bg-brand-alt">Careers</Link>
            </div>
          </div>

          <div className="group relative">
            <button type="button" className="inline-flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-semibold text-brand-heading hover:bg-brand-alt">
              Resources <ChevronDown className="h-4 w-4 transition group-hover:rotate-180" />
            </button>
            <div className="invisible absolute left-0 top-full w-52 translate-y-2 rounded-2xl border border-brand-border bg-white p-3 opacity-0 shadow-2xl transition group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
              <Link href="/blog" className="block rounded-lg px-3 py-2 text-sm text-brand-text hover:bg-brand-alt">Blog</Link>
              <Link href="/faqs" className="block rounded-lg px-3 py-2 text-sm text-brand-text hover:bg-brand-alt">FAQs</Link>
              <Link href="/website-audit" className="block rounded-lg px-3 py-2 text-sm text-brand-text hover:bg-brand-alt">Free Website Audit</Link>
            </div>
          </div>

          <Link href="/contact" className="rounded-lg px-3 py-2 text-sm font-semibold text-brand-heading hover:bg-brand-alt">Contact</Link>
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <Link href={ctas.audit} className="rounded-lg border border-brand-primary px-4 py-2 text-sm font-semibold text-brand-primary hover:bg-brand-highlight">Free Audit</Link>
          <Link href={ctas.consultation} className="rounded-lg bg-brand-primary px-4 py-2 text-sm font-semibold text-white hover:bg-brand-primary-hover">Get Free Consultation</Link>
        </div>

        <MobileNav
          categories={navCategories}
          phone={settings.phone}
          email={settings.email}
          whatsapp={settings.whatsapp}
          ctas={ctas}
        />
      </div>
    </header>
  );
}
