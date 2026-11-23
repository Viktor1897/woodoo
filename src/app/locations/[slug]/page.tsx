import { notFound } from "next/navigation";
import { LOCATIONS } from "@/data/simple";
import { BranchDetailClient } from "./BranchDetailClient";

export function generateStaticParams() {
  return LOCATIONS.map((loc) => ({ slug: loc.id }));
}

export default async function BranchDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const location = LOCATIONS.find((loc) => loc.id === slug);

  if (!location) {
    notFound();
  }

  return <BranchDetailClient location={location} />;
}
