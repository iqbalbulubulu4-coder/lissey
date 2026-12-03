import type { Metadata, Viewport } from "next";
import "@fontsource-variable/inter";
import "@fontsource-variable/fraunces/full.css";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SmoothScroll } from "@/components/providers/SmoothScroll";
import { site } from "@/lib/content";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Mübariz Liseyi — Gələcəyin uğurlu insanları burada yetişir",
    template: "%s — Mübariz Liseyi",
  },
  description: site.description,
  keywords: [
    "Mübariz Liseyi",
    "Mübariz",
    "lüsey Azərbaycan",
    "qəbul imtahanı",
    "aylıq sınaq imtahanı",
    "Cambridge Beynəlxalq Məktəbi",
    "Məktəb qeydiyyatı",
  ],
  openGraph: {
    type: "website",
    locale: "az_AZ",
    siteName: site.name,
    url: siteUrl,
    title: "Mübariz Liseyi — Gələcəyin uğurlu insanları burada yetişir",
    description: site.description,
    images: [
      { url: "/og.jpg", width: 1200, height: 630, alt: "Mübariz Liseyi" },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mübariz Liseyi — Gələcəyin uğurlu insanları burada yetişir",
    description: site.description,
    images: ["/og.jpg"],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#0b1117",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  name: site.name,
  alternateName: "Mubariz Lyceum",
  foundingDate: "2010",
  url: siteUrl,
  logo: `${siteUrl}/icon.svg`,
  telephone: "+994 77 220 20 21",
  sameAs: [site.instagram, site.tiktok],
  description: site.description,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="az">
      <body className="flex min-h-dvh flex-col">
        {/* Progressive enhancement: JS olduqda hero əvvəlcədən gizlənir, sonra açılır. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `document.documentElement.classList.add("js");`,
          }}
        />
        <a href="#main" className="skip-link">
          Məzmuna keç
        </a>
        <SmoothScroll>
          <Navbar />
          <main id="main" className="flex-1">
            {children}
          </main>
          <Footer />
        </SmoothScroll>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
