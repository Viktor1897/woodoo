import type { ReactNode } from "react";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "SIMPLE Academy, kursy barberskie",
  description:
    "Kursy barberskie w Poznaniu przy ul. Katowickiej 55B: barber od zera w grupie lub indywidualnie oraz Level up dla pracujących barberów. 90% praktyki.",
  path: "/academy",
});

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
