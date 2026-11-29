import { Cormorant_Garamond, Jost } from "next/font/google";
import site, { hoursText } from "../lib/site";
import "./globals.css";

const display = Cormorant_Garamond({ subsets: ["latin"], weight: ["500", "600", "700"], variable: "--font-display", display: "swap" });
const body = Jost({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-body", display: "swap" });

const title = `${site.name} | Café in Masab Tank, Hyderabad`;
export const metadata = {
  metadataBase: new URL(site.url),
  title,
  description: `${site.intro} ${hoursText}.`,
  openGraph: { title, description: site.intro, type: "website", images: ["/images/hero.webp"] },
};
export const viewport = { width: "device-width", initialScale: 1, viewportFit: "cover", themeColor: "#1A120D" };

const ld = {
  "@context": "https://schema.org",
  "@type": "CafeOrCoffeeShop",
  name: site.name,
  address: { "@type": "PostalAddress", streetAddress: site.address.line1, addressLocality: "Hyderabad", addressRegion: "Telangana", postalCode: "500028", addressCountry: "IN" },
  openingHours: "Mo-Su 09:30-23:45",
  sameAs: [site.links.instagram],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>
        <noscript><style>{".rv{opacity:1!important;transform:none!important}"}</style></noscript>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
        {children}
      </body>
    </html>
  );
}
