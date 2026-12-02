import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import { Analytics } from "@/components/analytics";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Tech Delice | Built on Trust. Driven by Performance.",
    template: "%s | Tech Delice",
  },
  description:
    "Tech Delice provides website development, SEO, digital marketing, social media and branding solutions for businesses that want measurable growth.",
  openGraph: {
    siteName: "Tech Delice",
    locale: "en_IN",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} ${manrope.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-white text-brand-text">
        <Analytics />
        {children}
      </body>
    </html>
  );
}
