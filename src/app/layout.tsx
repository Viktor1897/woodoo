import type { Metadata } from "next";
import { Archivo } from "next/font/google";
import type { ReactNode } from "react";
import { LocaleProvider } from "@/components/LocaleProvider";
import { BASE_PATH } from "@/lib/base-path";
import { BASE_OPEN_GRAPH } from "@/lib/metadata";
import "./globals.css";

const archivo = Archivo({
  subsets: ["latin", "latin-ext"],
  axes: ["wdth"],
  variable: "--font-archivo",
  display: "swap",
});

const description =
  "Strzyżenie męskie i strzyżenie brody w Poznaniu. Trzy salony: Bukowska, Marcelin i Katowicka, otwarte codziennie 09:00–21:00. Ocena 5,0 na podstawie ponad 14 700 opinii.";

export const metadata: Metadata = {
  metadataBase: new URL("https://simplebarber.pl"),
  title: "SIMPLE Barbershop Poznań | Bukowska, Marcelin, Katowicka",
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
    ...BASE_OPEN_GRAPH,
    title: "SIMPLE Barbershop Poznań",
    description,
    url: "https://simplebarber.pl/",
  },
  icons: {
    icon: [
      { url: `${BASE_PATH}/favicon.ico` },
      { url: `${BASE_PATH}/assets/images/favicons/icon.svg`, type: "image/svg+xml" },
    ],
    apple: `${BASE_PATH}/assets/images/favicons/apple.png`,
  },
  manifest: `${BASE_PATH}/manifest.webmanifest`,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pl" className={archivo.variable} data-scroll-behavior="smooth">
      <body>
        <LocaleProvider>{children}</LocaleProvider>
      </body>
    </html>
  );
}
