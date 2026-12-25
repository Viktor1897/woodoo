import type { Metadata } from "next";

const SITE_URL = "https://simplebarber.pl";

export const BASE_OPEN_GRAPH = {
  siteName: "SIMPLE Barbershop",
  type: "website",
  locale: "pl_PL",
  alternateLocale: ["en_US"],
  images: ["/assets/images/editorial/hero-craft.jpg"],
} satisfies Metadata["openGraph"];

export function pageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: `/${string}`;
}): Metadata {
  const fullTitle = `${title} | SIMPLE Barbershop Poznań`;

  return {
    title: fullTitle,
    description,
    alternates: { canonical: path },
    openGraph: {
      ...BASE_OPEN_GRAPH,
      title: fullTitle,
      description,
      url: `${SITE_URL}${path}`,
    },
  };
}
