import type { ReactNode } from "react";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "O nas",
  description:
    "Poznaj zespół SIMPLE Barbershop: trzy salony w Poznaniu — Bukowska, Marcelin i Katowicka — oraz własna akademia barberska.",
  path: "/about",
});

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
