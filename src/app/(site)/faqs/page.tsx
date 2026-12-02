import type { Metadata } from "next";
import { getFaqs, getSettings } from "@/lib/data";
import { ButtonLink, Container, PageHero } from "@/components/site-ui";
import { FaqAccordion, type FaqItem } from "@/components/faq-accordion";

export const metadata: Metadata = {
  title: "FAQs",
  description: "Frequently asked questions about Tech Delice services, pricing and process.",
};

export default async function FaqsPage() {
  const [faqs, settings] = await Promise.all([getFaqs(), getSettings()]);
  const items: FaqItem[] = faqs.map((faq) => ({ question: faq.question, answer: faq.answer, category: faq.category }));

  return (
    <>
      <PageHero eyebrow="FAQs" title="Frequently asked questions" description="Quick answers about working with Tech Delice." />
      <section className="py-16">
        <Container className="max-w-4xl">
          {items.length === 0 ? (
            <div className="rounded-2xl border border-brand-border bg-white p-10 text-center">
              <h2 className="font-heading text-2xl font-bold text-brand-heading">FAQs coming soon</h2>
              <p className="mt-3 text-brand-secondary">We are updating our FAQ section.</p>
            </div>
          ) : (
            <FaqAccordion items={items} defaultOpen={null} />
          )}
          <div className="mt-10 text-center">
            <p className="text-brand-secondary">Still have questions?</p>
            <ButtonLink href={settings.ctas?.experts || "/contact?intent=experts"} variant="secondary" className="mt-4">Talk to Our Experts</ButtonLink>
          </div>
        </Container>
      </section>
    </>
  );
}
