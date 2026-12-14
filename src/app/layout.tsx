import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "D.S. Construction | Civil, Mechanical & Decoration Work - Jamshedpur",
  description:
    "D.S. Construction provides professional civil construction, mechanical work, and decoration services in Jamshedpur. Quality workmanship with safety and reliability. Get a free quote today.",
  keywords: [
    "construction company jamshedpur",
    "civil construction",
    "mechanical work",
    "decoration work",
    "building construction",
    "renovation services",
    "DS Construction",
  ],
  authors: [{ name: "D.S. Construction" }],
  openGraph: {
    title: "D.S. Construction | Civil, Mechanical & Decoration Work",
    description:
      "Professional civil construction, mechanical work, and decoration services in Jamshedpur. Quality, Safety, Reliability.",
    type: "website",
    locale: "en_IN",
    siteName: "D.S. Construction",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <meta name="theme-color" content="#101F3F" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              name: "D.S. Construction",
              description:
                "Professional civil construction, mechanical work, and decoration services in Jamshedpur, Jharkhand, India.",
              url: "https://ds-construction.vercel.app",
              telephone: "+918093882705",
              email: "kaushik.dsconstruction@gmail.com",
              address: {
                "@type": "PostalAddress",
                streetAddress: "H. No. 98, Lane No 5, Parsudih, Agrico",
                addressLocality: "Jamshedpur",
                addressRegion: "Jharkhand",
                postalCode: "831009",
                addressCountry: "IN",
              },
              areaServed: "Jamshedpur, Jharkhand, India",
              serviceType: [
                "Civil Construction",
                "Residential Construction",
                "Commercial Construction",
                "Industrial Construction",
                "Mechanical Work",
                "Interior Decoration",
                "Renovation and Remodeling",
                "Painting and Finishing",
                "Maintenance Services",
              ],
            }),
          }}
        />
      </head>
      <body className="min-h-screen flex flex-col antialiased">
        {children}
      </body>
    </html>
  );
}
