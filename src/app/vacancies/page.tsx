"use client";

import Image from "next/image";
import { VACANCY_ROLES, mailtoHref } from "@/data/simple";
import { ButtonLink, Heading, RuledList, Section } from "@/components/ui";
import { useSimpleContext } from "@/components/LocaleProvider";
import { PageHero } from "@/components/PageHero";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import styles from "@/components/subpages.module.css";

const TEXT = {
  pl: {
    title: "Kariera",
    lead: "Szukamy barberów i\u00a0administratorów do salonów SIMPLE w\u00a0Poznaniu.",
    cta: "Wyślij CV",
    imageAlt: "Barber z zespołu SIMPLE",
    roles: "Oferty pracy",
    details: "Zobacz ofertę",
    why: "Jak się u\u00a0nas pracuje",
    whyImageAlt: "Nożyczki, grzebień i brzytwa na kamiennym blacie",
    whyItems: [
      { figure: "01", title: "Życzliwe i\u00a0wyrozumiałe kierownictwo" },
      { figure: "02", title: "Wesoły zespół bez snobizmu" },
      { figure: "03", title: "Integracje i\u00a0imprezy firmowe" },
      { figure: "04", title: "Pomoc w\u00a0legalizacji dla obcokrajowców" },
    ],
  },
  en: {
    title: "Careers",
    lead: "We are hiring barbers and administrators for the SIMPLE barbershops in Poznań.",
    cta: "Send your CV",
    imageAlt: "A barber from the SIMPLE team",
    roles: "Open roles",
    details: "See the role",
    why: "What it is like to work here",
    whyImageAlt: "Scissors, comb and razor on a stone counter",
    whyItems: [
      { figure: "01", title: "Kind and understanding management" },
      { figure: "02", title: "A cheerful team without snobbery" },
      { figure: "03", title: "Team building and company events" },
      { figure: "04", title: "Help with legalisation for foreigners" },
    ],
  },
};

export default function VacanciesPage() {
  const { locale } = useSimpleContext();
  const t = TEXT[locale];

  return (
    <>
      <SiteHeader />

      <main>
        <PageHero
          title={t.title}
          text={<p>{t.lead}</p>}
          action={
            <ButtonLink variant="secondary" bracketed href={mailtoHref("CV: SIMPLE Barbershop")}>
              {t.cta}
            </ButtonLink>
          }
          image={{
            src: "/assets/images/editorial/barber-2.jpg",
            alt: t.imageAlt,
            position: "50% 20%",
          }}
        />

        <Section aria-labelledby="roles-heading">
          <Heading id="roles-heading" className={styles.title}>
            {t.roles}
          </Heading>
          <ul className={styles.roles}>
            {VACANCY_ROLES.map((role) => (
              <li key={role.id} className={styles.role}>
                <Heading as="h3" size="title">
                  {role.title[locale]}
                </Heading>
                <div>
                  <p className={styles.pay}>{role.pay[locale]}</p>
                  <p>{role.summary[locale]}</p>
                </div>
                <ButtonLink variant="dark" href={`/vacancies/${role.id}`}>
                  {t.details}
                </ButtonLink>
              </li>
            ))}
          </ul>
        </Section>

        <Section tone="muted" aria-labelledby="why-heading">
          <div className={styles.split}>
            <div className={styles.photo}>
              <Image
                src="/assets/images/editorial/gallery-tools.jpg"
                alt={t.whyImageAlt}
                fill
                sizes="(max-width: 900px) 100vw, 50vw"
              />
            </div>
            <div className={styles.content}>
              <Heading id="why-heading">{t.why}</Heading>
              <RuledList size="compact" items={t.whyItems} />
            </div>
          </div>
        </Section>
      </main>

      <SiteFooter />
    </>
  );
}
