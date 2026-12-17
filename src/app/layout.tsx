import type { Metadata, Viewport } from "next";
import "@fontsource-variable/inter-tight";
import "@fontsource/michroma";
import "@fontsource/orbitron/500.css";
import "@fontsource/orbitron/600.css";
import "@fontsource/orbitron/700.css";
import "@fontsource/jetbrains-mono/400.css";
import "@fontsource/jetbrains-mono/500.css";
import "./globals.css";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { Intro } from "@/components/Intro";
import { RouteTransition } from "@/components/RouteTransition";
import { SITE, VENTURES } from "@/content/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: `${SITE.name} — ${SITE.tagline}`, template: `%s · ${SITE.short}` },
  description: SITE.description,
  applicationName: SITE.name,
  keywords: ["QUBE Ventures", "Bangladesh technology", "assistive technology", "C.A.R.E. smart wheelchair", "robotics Bangladesh", "Made in Bangladesh"],
  openGraph: {
    type: "website",
    siteName: SITE.name,
    title: `${SITE.name} — ${SITE.tagline}`,
    description: SITE.description,
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "QUBE Ventures Limited" }],
  },
  twitter: { card: "summary_large_image", title: SITE.name, description: SITE.description, images: ["/og.png"] },
  icons: { icon: "/favicon.png", apple: "/apple-touch-icon.png" },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = { themeColor: "#000000", colorScheme: "dark" };

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: SITE.name,
  alternateName: SITE.short,
  url: SITE.url,
  logo: `${SITE.url}/brand/qube-logo.png`,
  slogan: SITE.tagline,
  description: SITE.description,
  address: { "@type": "PostalAddress", addressCountry: "BD" },
  founder: [
    { "@type": "Person", name: "Md. Shafayet Biswas" },
    { "@type": "Person", name: "Debojit Saha Jit" },
    { "@type": "Person", name: "Sabit Islam Efty" },
  ],
  subOrganization: VENTURES.filter((v) => v.status === "Active").map((v) => ({ "@type": "Organization", name: v.name })),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }} />
        <Intro />
        <RouteTransition />
        <Nav />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
