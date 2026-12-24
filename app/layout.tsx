import type { Metadata } from "next";
import { socialMetadata } from "@/lib/social-metadata";


import { Analytics } from "@vercel/analytics/next";

export const metadata: Metadata = {
  ...socialMetadata("Site Acquisition, Engineering & Construction | Odiscom", "Fiber/OSP engineering, site acquisition, joint use, wireless & DAS A&E, network facilities and construction capabilities from Odiscom.", "/"),
  metadataBase: new URL("https://www.odiscom.com"),
  title: {
    default: "Site Acquisition, Engineering & Construction | Odiscom",
    template: "%s | Odiscom",
  },
  description:
    "Odiscom brings together fiber/OSP engineering, site acquisition, joint use, wireless and structural engineering, and construction capabilities.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "Organization", name: "Odiscom LLC", url: "https://www.odiscom.com", logo: "https://www.odiscom.com/logos/odiscom.png", sameAs: ["https://www.linkedin.com/company/odiscom-llc"], email: "info@odiscom.com", telephone: "+1-469-531-1176", description: "Site acquisition, fiber and OSP engineering, fiber-optic ILA hut engineering, wireless and DAS A&E, permitting and engineering support for broadband deployment.", address: { "@type": "PostalAddress", addressLocality: "League City", addressRegion: "TX", addressCountry: "US" } }) }} />
        <Analytics />
      </body>
    </html>
  );
}
