import type { ReactNode } from "react";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Kariera",
  description:
    "Oferty pracy w SIMPLE Barbershop w Poznaniu: barber, administrator salonu i manager.",
  path: "/vacancies",
});

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
