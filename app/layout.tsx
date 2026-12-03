import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";
import AnnouncementBar from "@/components/AnnouncementBar";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import StickyQuickBooking from "@/components/StickyQuickBooking";
import DemoBookingModal from "@/components/DemoBookingModal";
import { ClientProvider } from "@/context/ClientContext";
import { businessInfo } from "@/data/siteData";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Demo Beauty Salon & Spa | Sample City",
    template: "%s | Demo Beauty Salon & Spa"
  },
  description:
    "Sample placeholder beauty salon & spa template in Sample City. Dummy salon menu covering balayage, haircuts, botanical facials, therapeutic massage, clean nails, and lashes.",
  keywords: [
    "beauty salon template demo",
    "hair salon and spa demo",
    "balayage and botanical colour",
    "clean manicure lounge",
    "bridal hair and makeup demo"
  ],
  authors: [{ name: "Founder Sample One (Demo)" }],
  creator: "Demo Beauty Salon & Spa",
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: {
      index: false,
      follow: false,
      noimageindex: true
    }
  }
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const schemaData = {
    "@context": "https://schema.org",
    "@type": ["BeautySalon", "HairSalon", "DaySpa"],
    "name": businessInfo.name,
    "description":
      "Sample placeholder website for a beauty salon and wellness spa in Sample City offering balayage, haircuts, facials, massage, clean nails, and bridal styling.",
    "telephone": businessInfo.displayPhone,
    "email": businessInfo.email,
    "address": {
      "@type": "PostalAddress",
      "streetAddress": `${businessInfo.address.street}, ${businessInfo.address.suite}`,
      "addressLocality": businessInfo.address.city,
      "addressRegion": businessInfo.address.state,
      "postalCode": businessInfo.address.zip,
      "addressCountry": "XX"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 0,
      "longitude": 0
    },
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Sunday", "Monday", "Wednesday", "Thursday", "Friday", "Saturday"],
        "opens": "09:00",
        "closes": "21:00"
      }
    ],
    "priceRange": "₹₹",
    "paymentAccepted": "Cash, UPI, Credit Card, Debit Card",
    "founder": {
      "@type": "Person",
      "name": "Founder Sample One",
      "jobTitle": "Founder & Master Hair Stylist (Sample)"
    }
  };

  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${manrope.variable} h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-[#F8F6F1] text-[#292A27]">
        <ClientProvider>
          <AnnouncementBar />
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <StickyQuickBooking />
          <DemoBookingModal />
        </ClientProvider>
      </body>
    </html>
  );
}
