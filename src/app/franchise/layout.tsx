import type { ReactNode } from "react";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Franczyza",
  description:
    "Franczyza SIMPLE Barbershop: ścieżka otwarcia salonu, szacowany budżet inwestycji i kalkulator zwrotu.",
  path: "/franchise",
});

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
