import type { Metadata } from "next";
import { getTestimonials, getSettings } from "@/lib/data";
import { ButtonLink, Container, PageHero } from "@/components/site-ui";
import { TestimonialSlider } from "@/components/testimonial-slider";

export const metadata: Metadata = {
  title: "Testimonials",
  description: "Verified client testimonials for Tech Delice websites, SEO and marketing services.",
};

export default async function TestimonialsPage() {
  const [testimonials, settings] = await Promise.all([getTestimonials(), getSettings()]);

  return (
    <>
      <PageHero eyebrow="Testimonials" title="Trusted by businesses that value performance" description="We display only genuine, approved client reviews." />
      <section className="py-16">
        <Container>
          {testimonials.length === 0 ? (
            <div className="mx-auto max-w-2xl rounded-2xl border border-brand-border bg-white p-10 text-center">
              <h2 className="font-heading text-2xl font-bold text-brand-heading">Testimonials coming soon</h2>
              <p className="mt-3 text-brand-secondary">We publish only verified client feedback.</p>
            </div>
          ) : (
            <TestimonialSlider items={testimonials.map((item) => ({ id: item.id, clientName: item.clientName, company: item.company, rating: item.rating, content: item.content }))} />
          )}
          <div className="mt-12 text-center">
            <ButtonLink href={settings.ctas?.consultation || "/contact"} variant="secondary">Become Our Next Success Story</ButtonLink>
          </div>
        </Container>
      </section>
    </>
  );
}
