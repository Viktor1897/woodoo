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
    lead: "Szukamy ludzi do wszystkich trzech salonów w\u00a0Poznaniu: Bukowska, Marcelin i\u00a0Katowicka.",
    cta: "Wyślij CV",
    imageAlt: "Barber z zespołu SIMPLE",
    roles: "Oferty pracy",
    details: "Zobacz ofertę",
    apply: "Aplikuj",
    why: "Jak się u\u00a0nas pracuje",
    whyImageAlt: "Nożyczki, grzebień i brzytwa na kamiennym blacie",
    whyItems: [
      { figure: "01", title: "Szkolenia i\u00a0jasna ścieżka awansu" },
      { figure: "02", title: "Wypłata zawsze w\u00a0terminie" },
      { figure: "03", title: "Wygodne, dobrze wyposażone stanowisko" },
      { figure: "04", title: "Zgrany, życzliwy zespół" },
    ],
  },
  en: {
    title: "Careers",
    lead: "We are hiring for all three barbershops in Poznań: Bukowska, Marcelin and Katowicka.",
    cta: "Send your CV",
    imageAlt: "A barber from the SIMPLE team",
    roles: "Open roles",
    details: "See the role",
    apply: "Apply",
    why: "What it is like to work here",
    whyImageAlt: "Scissors, comb and razor on a stone counter",
    whyItems: [
      { figure: "01", title: "Training and a clear path to promotion" },
      { figure: "02", title: "Pay that always arrives on time" },
      { figure: "03", title: "A comfortable, well-equipped station" },
      { figure: "04", title: "A friendly, close-knit team" },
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
                <div>
                  <Heading as="h3" size="title">
                    {role.title[locale]}
                  </Heading>
                  <p className={styles.muted}>{role.branch[locale]}</p>
                </div>
                <div>
                  <p className={styles.pay}>{role.comp[locale]}</p>
                  <p>{role.summary[locale]}</p>
                </div>
                <ButtonLink
                  variant="dark"
                  href={role.slug ?? mailtoHref(`CV: ${role.title[locale]}`)}
                >
                  {role.slug ? t.details : t.apply}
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
