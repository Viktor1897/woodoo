import type { ReactNode } from "react";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Praca: Barber / Top Barber",
  description:
    "Praca dla barbera w SIMPLE Barbershop w Poznaniu: 50% od usług, elastyczny grafik i szkolenia w SIMPLE Academy.",
  path: "/vacancies/barber",
});

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
