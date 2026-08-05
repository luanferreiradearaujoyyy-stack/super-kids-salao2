import type { Metadata } from "next";
import { Baloo_2, Nunito } from "next/font/google";
import { siteConfig } from "@/lib/config";
import "./globals.css";

const baloo = Baloo_2({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-baloo",
  display: "swap",
});

const nunito = Nunito({
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
  variable: "--font-nunito",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} | Corte de Cabelo Infantil em Brasília - DF`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: [
    "corte de cabelo infantil",
    "salão infantil Brasília",
    "corte infantil Sudoeste",
    "barbearia infantil DF",
    "primeiro corte de cabelo",
    "Super Kids Salão Infantil",
  ],
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: siteConfig.url,
    title: `${siteConfig.name} | O corte de cabelo que as crianças adoram!`,
    description: siteConfig.description,
    siteName: siteConfig.name,
    images: [
      {
        url: siteConfig.images.ogImage,
        width: 1200,
        height: 630,
        alt: siteConfig.name,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} | O corte de cabelo que as crianças adoram!`,
    description: siteConfig.description,
    images: [siteConfig.images.ogImage],
  },
  icons: {
    icon: siteConfig.images.favicon,
  },
  robots: {
    index: true,
    follow: true,
  },
};

// Converte o nome do dia em português (definido em lib/config.ts) para o
// enum de dia da semana esperado pelo Schema.org (usado no JSON-LD abaixo).
function dayNameToSchemaEnum(day: string): string {
  const map: Record<string, string> = {
    "Segunda-feira": "Monday",
    "Terça-feira": "Tuesday",
    "Quarta-feira": "Wednesday",
    "Quinta-feira": "Thursday",
    "Sexta-feira": "Friday",
    Sábado: "Saturday",
    Domingo: "Sunday",
  };
  return map[day] ?? day;
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const localBusinessJsonLd = {
    "@context": "https://schema.org",
    "@type": "HairSalon",
    name: siteConfig.name,
    image: `${siteConfig.url}${siteConfig.images.ogImage}`,
    "@id": siteConfig.url,
    url: siteConfig.url,
    telephone: `+${siteConfig.contact.phoneRaw}`,
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.address.line1,
      addressLocality: siteConfig.address.city,
      addressRegion: siteConfig.address.state,
      postalCode: siteConfig.address.zip,
      addressCountry: siteConfig.address.countryCode,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: siteConfig.address.lat,
      longitude: siteConfig.address.lng,
    },
    openingHoursSpecification: siteConfig.hours
      .filter((h) => !h.closed)
      .map((h) => ({
        "@type": "OpeningHoursSpecification",
        dayOfWeek: `https://schema.org/${dayNameToSchemaEnum(h.day)}`,
        opens: h.time.split(" – ")[0],
        closes: h.time.split(" – ")[1],
      })),
    sameAs: [siteConfig.social.instagram.url].filter(Boolean),
  };

  return (
    <html lang="pt-BR" className={`${baloo.variable} ${nunito.variable}`}>
      <body>
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
