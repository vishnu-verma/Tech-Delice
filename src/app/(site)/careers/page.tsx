import type { Metadata } from "next";
import { Briefcase, HeartHandshake, Rocket } from "lucide-react";
import { getSettings } from "@/lib/data";
import { ButtonLink, Card, Container, PageHero } from "@/components/site-ui";

export const metadata: Metadata = {
  title: "Careers",
  description: "Explore career opportunities at Tech Delice.",
};

export default async function CareersPage() {
  const settings = await getSettings();

  return (
    <>
      <PageHero eyebrow="Careers" title="Build your career with Tech Delice" description="Join a team focused on trust, performance and continuous learning." />
      <section className="py-16">
        <Container className="grid gap-6 lg:grid-cols-3">
          <Card className="p-6">
            <Rocket className="h-8 w-8 text-brand-primary" />
            <h2 className="mt-4 font-heading text-xl font-bold text-brand-heading">Growth</h2>
            <p className="mt-2 text-sm text-brand-secondary">Work on real client projects across web, SEO and marketing.</p>
          </Card>
          <Card className="p-6">
            <HeartHandshake className="h-8 w-8 text-brand-primary" />
            <h2 className="mt-4 font-heading text-xl font-bold text-brand-heading">Culture</h2>
            <p className="mt-2 text-sm text-brand-secondary">Collaborative, transparent and performance-driven environment.</p>
          </Card>
          <Card className="p-6">
            <Briefcase className="h-8 w-8 text-brand-primary" />
            <h2 className="mt-4 font-heading text-xl font-bold text-brand-heading">Impact</h2>
            <p className="mt-2 text-sm text-brand-secondary">Help businesses grow through technology and digital marketing.</p>
          </Card>
        </Container>
        <div className="mt-12 rounded-2xl border border-brand-border bg-white p-8 text-center">
          <h2 className="font-heading text-2xl font-bold text-brand-heading">No open roles listed yet</h2>
          <p className="mt-2 text-brand-secondary">Send your resume and portfolio to our team for future opportunities.</p>
          <ButtonLink href={`${settings.ctas?.experts || "/contact"}?intent=career`} className="mt-5">Send Your Profile</ButtonLink>
        </div>
      </section>
    </>
  );
}
