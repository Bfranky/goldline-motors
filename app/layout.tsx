import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "GOLDLINE MOTORS | 5-Star Car Dealer in Alakuko, Lagos | Quality Used Cars",
  description: "Perfect 5.0★ rated car dealer in Alakuko, Lagos. Quality Nigerian & foreign used cars. Honda, Toyota, Mercedes, BMW. Unity Road, opposite Justice. Test drives available. Call 0805 655 2504",
  keywords: "car dealer Lagos, used cars Alakuko, GOLDLINE MOTORS, quality cars Lagos, Nigerian used cars, foreign used cars, Unity Road car dealer, buy car Lagos",
  openGraph: {
    title: "GOLDLINE MOTORS | Quality Used Cars in Lagos",
    description: "5.0★ rated car dealer in Alakuko, Lagos. Quality pre-owned vehicles at competitive prices.",
    type: "website",
    locale: "en_NG",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "AutoDealer",
          name: "GOLDLINE MOTORS",
          address: {
            "@type": "PostalAddress",
            streetAddress: "1 Unity Road, Opposite Justice, Alakuko",
            addressLocality: "Ojokoro",
            addressRegion: "Lagos",
            postalCode: "100313",
            addressCountry: "NG",
          },
          telephone: "+2348056552504",
          aggregateRating: { "@type": "AggregateRating", ratingValue: "5.0", reviewCount: "10", bestRating: "5" },
          priceRange: "₦₦₦",
          openingHours: "Mo-Su 09:00-18:00",
        })}} />
      </head>
      <body>{children}</body>
    </html>
  );
}
