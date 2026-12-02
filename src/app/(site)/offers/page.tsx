import type { Metadata } from "next";
import Link from "next/link";
import { getActiveOffers, getSettings } from "@/lib/data";
import { formatDate, formatINR, toNumber } from "@/lib/utils";
import { ButtonLink, Card, Container, PageHero } from "@/components/site-ui";
import { OfferCountdown } from "@/components/offer-countdown";

export const metadata: Metadata = {
  title: "Latest Offers",
  description: "Active discounts and promotional offers from Tech Delice.",
};

export default async function OffersPage() {
  const [offers, settings] = await Promise.all([getActiveOffers(), getSettings()]);

  return (
    <>
      <PageHero eyebrow="Offers" title="Latest discounts and promotions" description="Claim active offers before they expire. Final prices are calculated automatically at enquiry." />
      <section className="py-16">
        <Container>
          {offers.length === 0 ? (
            <Card className="mx-auto max-w-2xl p-10 text-center">
              <h2 className="font-heading text-2xl font-bold text-brand-heading">No active offers right now</h2>
              <p className="mt-3 text-brand-secondary">Check back soon or request a custom quote for your project.</p>
              <ButtonLink href={settings.ctas?.quote || "/contact?intent=quote"} className="mt-6">Request a Quote</ButtonLink>
            </Card>
          ) : (
            <div className="grid gap-6 lg:grid-cols-2">
              {offers.map((offer) => (
                <Card key={offer.id} className="flex flex-col p-6">
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-primary">
                    {offer.type === "percentage" ? `${toNumber(offer.value)}% off` : `${formatINR(offer.value)} off`}
                  </p>
                  <h2 className="mt-2 font-heading text-2xl font-bold text-brand-heading">{offer.bannerTitle || offer.name}</h2>
                  {offer.bannerDescription ? <p className="mt-2 text-sm text-brand-secondary">{offer.bannerDescription}</p> : offer.description ? <p className="mt-2 text-sm text-brand-secondary">{offer.description}</p> : null}
                  {offer.couponCode ? <p className="mt-3 inline-flex w-fit rounded-lg bg-brand-highlight px-3 py-1 text-sm font-bold text-brand-primary">Coupon: {offer.couponCode}</p> : null}
                  <div className="mt-5 flex flex-wrap items-center gap-4">
                    {offer.showCountdown ? <OfferCountdown endDate={offer.endDate.toISOString()} /> : <p className="text-sm text-brand-secondary">Valid till {formatDate(offer.endDate)}</p>}
                  </div>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <ButtonLink href={`/contact?intent=offer&offerId=${offer.id}`}>Claim Offer</ButtonLink>
                    <Link href="/pricing" className="inline-flex items-center rounded-lg border border-brand-border px-5 py-3 text-sm font-semibold text-brand-heading hover:bg-brand-alt">View Pricing</Link>
                  </div>
                  {offer.terms ? <p className="mt-4 text-xs text-brand-secondary">{offer.terms}</p> : null}
                </Card>
              ))}
            </div>
          )}
        </Container>
      </section>
    </>
  );
}
