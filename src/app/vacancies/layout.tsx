import type { ReactNode } from "react";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Kariera",
  description:
    "Oferty pracy w SIMPLE Barbershop w Poznaniu: barber i administrator.",
  path: "/vacancies",
});

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
