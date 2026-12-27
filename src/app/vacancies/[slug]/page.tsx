import { notFound } from "next/navigation";
import { VACANCY_ROLES } from "@/data/simple";
import { pageMetadata } from "@/lib/metadata";
import { VacancyClient } from "./VacancyClient";

export function generateStaticParams() {
  return VACANCY_ROLES.map((role) => ({ slug: role.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const role = VACANCY_ROLES.find((item) => item.id === slug);
  if (!role) return {};

  return pageMetadata({
    title: `Praca: ${role.title.pl}`,
    description: `${role.title.pl} w SIMPLE Barbershop w Poznaniu. ${role.pay.pl}. ${role.summary.pl}`,
    path: `/vacancies/${role.id}`,
  });
}

export default async function VacancyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const role = VACANCY_ROLES.find((item) => item.id === slug);

  if (!role) {
    notFound();
  }

  return <VacancyClient role={role} />;
}
