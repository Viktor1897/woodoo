import type { Metadata } from "next";
import { Inter, Syncopate, Unbounded } from "next/font/google";
import type { ReactNode } from "react";
import { LocaleProvider } from "@/components/LocaleProvider";
import "./globals.css";

const inter = Inter({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const syncopate = Syncopate({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-syncopate",
  display: "swap",
});

const unbounded = Unbounded({
  subsets: ["latin", "latin-ext"],
  weight: ["700", "800"],
  variable: "--font-unbounded",
  display: "swap",
});

const description =
  "SIMPLE Barbershop Poznań — precyzyjne strzyżenie męskie i brody. 3 lokalizacje w Poznaniu (Bukowska, Marcelin, Katowicka), 5.0 ★ (14 700+ opinii), otwarte Pon–Nd 09:00–21:00.";

export const metadata: Metadata = {
  metadataBase: new URL("https://simplebarber.pl"),
  title: "SIMPLE — Barbershop Poznań | Bukowska · Marcelin · Katowicka",
  description,
  keywords: [
    "barbershop Poznań",
    "SIMPLE Barbershop",
    "fryzjer męski Poznań",
    "strzyżenie męskie Poznań",
    "strzyżenie brody Poznań",
    "SIMPLE Academy",
  ],
  openGraph: {
    title: "SIMPLE — Barbershop Poznań",
    siteName: "SIMPLE Barbershop",
    description,
    type: "website",
    url: "https://simplebarber.pl/",
    locale: "pl_PL",
    alternateLocale: ["en_US"],
    images: ["/assets/images/editorial/hero-craft.jpg"],
  },
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/assets/images/favicons/icon.svg", type: "image/svg+xml" },
    ],
    apple: "/assets/images/favicons/apple.png",
  },
  manifest: "/manifest.webmanifest",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="pl"
      className={`${inter.variable} ${syncopate.variable} ${unbounded.variable}`}
    >
      <body>
        <LocaleProvider>{children}</LocaleProvider>
      </body>
    </html>
  );
}
