import type { Metadata } from "next";
import { SimpleExperience } from "@/components/SimpleExperience";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  return <SimpleExperience />;
}
