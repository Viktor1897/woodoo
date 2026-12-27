import { notFound } from "next/navigation";
import { LOCATIONS } from "@/data/simple";
import { pageMetadata } from "@/lib/metadata";
import { BranchDetailClient } from "./BranchDetailClient";

export function generateStaticParams() {
  return LOCATIONS.map((loc) => ({ slug: loc.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const location = LOCATIONS.find((loc) => loc.id === slug);
  if (!location) return {};

  return pageMetadata({
    title: `Barbershop ${location.name}`,
    description: `SIMPLE Barbershop, ${location.address}. Otwarte ${location.hours.pl}. ${location.note.pl}. Tel. ${location.phone}.`,
    path: `/locations/${location.id}`,
  });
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
