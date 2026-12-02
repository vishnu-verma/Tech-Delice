import type { Metadata } from "next";
import { BadgeCheck, Headset, Layers, LineChart, MessagesSquare, PenTool, ShieldCheck, Users } from "lucide-react";
import { getSettings } from "@/lib/data";
import { ButtonLink, Card, Container, PageHero, SectionHeading } from "@/components/site-ui";

export const metadata: Metadata = {
  title: "Why Choose Us",
  description: "Why businesses choose Tech Delice for websites, SEO, marketing and technology solutions.",
};

const reasons = [
  { title: "Client-First Approach", description: "We start with your business goals, customers and constraints.", Icon: Users },
  { title: "Transparent Pricing", description: "Clear packages and honest quotes with no hidden costs.", Icon: BadgeCheck },
  { title: "Performance-Driven Strategies", description: "We focus on measurable outcomes like leads, traffic and revenue.", Icon: LineChart },
  { title: "Customized Solutions", description: "Tailored websites and campaigns built around your requirements.", Icon: PenTool },
  { title: "Professional Execution", description: "Structured process from discovery to launch and beyond.", Icon: ShieldCheck },
  { title: "Reliable Communication", description: "Timely updates, clear reporting and responsive support.", Icon: MessagesSquare },
  { title: "Dedicated Client Support", description: "Ongoing assistance for maintenance, optimization and growth.", Icon: Headset },
  { title: "Long-Term Partnerships", description: "We grow with your business through continuous improvement.", Icon: Layers },
];

export default async function WhyChooseUsPage() {
  const settings = await getSettings();

  return (
    <>
      <PageHero eyebrow="Why Choose Us" title="A partner focused on trust and performance" description="We combine strategy, technology and marketing to help businesses grow sustainably." />
      <section className="py-16">
        <Container>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {reasons.map(({ title, description, Icon }) => (
              <Card key={title} className="p-6">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-highlight text-brand-primary"><Icon className="h-5 w-5" /></div>
                <h2 className="mt-4 font-heading font-bold text-brand-heading">{title}</h2>
                <p className="mt-2 text-sm text-brand-secondary">{description}</p>
              </Card>
            ))}
          </div>
        </Container>
      </section>
      <section className="bg-brand-alt/50 py-14">
        <Container className="text-center">
          <h2 className="font-heading text-2xl font-bold text-brand-heading">Ready to experience the difference?</h2>
          <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
            <ButtonLink href={settings.ctas?.consultation || "/contact"}>Get Free Consultation</ButtonLink>
            <ButtonLink href="/pricing" variant="secondary">View Pricing</ButtonLink>
          </div>
        </Container>
      </section>
    </>
  );
}
