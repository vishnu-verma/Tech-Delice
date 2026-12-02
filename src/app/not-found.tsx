import Link from "next/link";
import { ArrowLeft, Search } from "lucide-react";
import { Logo } from "@/components/logo";
import { ButtonLink, Container } from "@/components/site-ui";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <header className="border-b border-brand-border">
        <Container className="flex items-center justify-between py-4">
          <Link href="/" aria-label="Tech Delice home"><Logo size="sm" /></Link>
          <Link href="/" className="inline-flex items-center gap-2 text-sm font-semibold text-brand-heading hover:text-brand-primary"><ArrowLeft className="h-4 w-4" /> Back to home</Link>
        </Container>
      </header>
      <main className="flex flex-1 items-center bg-brand-alt/40">
        <Container className="py-20 text-center">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-brand-primary">404</p>
          <h1 className="mt-3 text-4xl font-extrabold text-brand-heading sm:text-5xl">Page not found</h1>
          <p className="mx-auto mt-4 max-w-xl text-brand-secondary">The page you are looking for may have moved or no longer exists.</p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <ButtonLink href="/"><Search className="mr-2 inline h-4 w-4" />Go to homepage</ButtonLink>
            <ButtonLink href="/services" variant="secondary">Explore services</ButtonLink>
            <ButtonLink href="/contact" variant="outline">Contact us</ButtonLink>
          </div>
        </Container>
      </main>
    </div>
  );
}
