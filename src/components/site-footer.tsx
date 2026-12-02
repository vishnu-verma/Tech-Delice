import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { getNavigationMenus, getServiceCategories, getSettings } from "@/lib/data";
import { Logo } from "@/components/logo";
import { NewsletterForm } from "@/components/newsletter-form";
import { SocialIcon } from "@/components/social-icon";

async function copyrightYear() {
  "use cache";
  return new Date().getFullYear();
}

export async function SiteFooter() {
  const [settings, footerMenus, legalMenus, categories] = await Promise.all([
    getSettings(),
    getNavigationMenus("footer"),
    getNavigationMenus("legal"),
    getServiceCategories(),
  ]);

  const social = settings.social ?? {};
  const socials = [
    { key: "facebook", label: "Facebook", href: social.facebook },
    { key: "instagram", label: "Instagram", href: social.instagram },
    { key: "linkedin", label: "LinkedIn", href: social.linkedin },
    { key: "twitter", label: "X", href: social.twitter },
    { key: "youtube", label: "YouTube", href: social.youtube },
  ].filter((item) => item.href);

  const year = await copyrightYear();

  return (
    <footer className="bg-brand-footer text-white">
      <div className="mx-auto max-w-7xl px-4 py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Logo variant="light" size="md" />
            <p className="mt-4 text-sm leading-6 text-white/70">
              {settings.companyName} helps businesses grow with high-performance websites, SEO, digital marketing and technology solutions.
            </p>
            <div className="mt-5 flex gap-2">
              {socials.map(({ key, label, href }) => (
                <a key={key} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="rounded-full bg-white/10 p-2 text-white/80 transition hover:bg-brand-primary hover:text-white">
                  <SocialIcon name={key} className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-heading text-sm font-bold uppercase tracking-[0.16em] text-brand-highlight">Quick Links</h3>
            <ul className="mt-4 space-y-2 text-sm text-white/75">
              {footerMenus.length > 0 ? footerMenus.map((item) => (
                <li key={item.id}>
                  <Link href={item.url} className="hover:text-white">{item.label}</Link>
                </li>
              )) : (
                <>
                  <li><Link href="/about" className="hover:text-white">About Us</Link></li>
                  <li><Link href="/services" className="hover:text-white">Services</Link></li>
                  <li><Link href="/pricing" className="hover:text-white">Pricing</Link></li>
                  <li><Link href="/portfolio" className="hover:text-white">Portfolio</Link></li>
                  <li><Link href="/contact" className="hover:text-white">Contact</Link></li>
                </>
              )}
            </ul>
          </div>

          <div>
            <h3 className="font-heading text-sm font-bold uppercase tracking-[0.16em] text-brand-highlight">Services</h3>
            <ul className="mt-4 space-y-2 text-sm text-white/75">
              {categories.slice(0, 8).map((category) => (
                <li key={category.slug}>
                  <Link href={`/services#${category.slug}`} className="hover:text-white">{category.name}</Link>
                </li>
              ))}
              <li><Link href="/services" className="font-semibold text-brand-highlight hover:text-white">View all services</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-heading text-sm font-bold uppercase tracking-[0.16em] text-brand-highlight">Contact</h3>
            <ul className="mt-4 space-y-3 text-sm text-white/75">
              {settings.phone ? (
                <li className="flex items-start gap-2"><Phone className="mt-0.5 h-4 w-4 shrink-0 text-brand-highlight" /><a href={`tel:${settings.phone.replace(/[^+\d]/g, "")}`} className="hover:text-white">{settings.phone}</a></li>
              ) : null}
              {settings.email ? (
                <li className="flex items-start gap-2"><Mail className="mt-0.5 h-4 w-4 shrink-0 text-brand-highlight" /><a href={`mailto:${settings.email}`} className="hover:text-white">{settings.email}</a></li>
              ) : null}
              {settings.address ? (
                <li className="flex items-start gap-2"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-highlight" /><span>{settings.address}</span></li>
              ) : null}
            </ul>
            <div className="mt-5">
              <p className="text-sm font-semibold text-white">Stay updated</p>
              <div className="mt-2"><NewsletterForm /></div>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-white/60 md:flex-row">
          <p>© {year} {settings.companyName}. All rights reserved.</p>
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
            {legalMenus.length > 0 ? legalMenus.map((item) => (
              <Link key={item.id} href={item.url} className="hover:text-white">{item.label}</Link>
            )) : (
              <>
                <Link href="/legal/privacy-policy" className="hover:text-white">Privacy Policy</Link>
                <Link href="/legal/terms-and-conditions" className="hover:text-white">Terms</Link>
                <Link href="/legal/refund-policy" className="hover:text-white">Refund Policy</Link>
              </>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
