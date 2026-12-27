import type { ReactNode } from "react";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Karty podarunkowe",
  description:
    "Karta podarunkowa do SIMPLE Barbershop w Poznaniu. Wybierz wygląd i kwotę, a potem zamów telefonicznie, e-mailem lub w salonie.",
  path: "/certificate",
});

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
