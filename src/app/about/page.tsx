"use client";

import { BARBERS, COPY } from "@/data/simple";
import { Button, Heading, RuledList, Section } from "@/components/ui";
import { useSimpleContext } from "@/components/LocaleProvider";
import { PageHero } from "@/components/PageHero";
import { People } from "@/components/People";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import styles from "@/components/subpages.module.css";

const TEXT = {
  pl: {
    title: "O nas",
    lead: "Strzyżemy w\u00a0Poznaniu od 2019 roku. Dziś to trzy salony, jeden standard pracy i\u00a0własna akademia barberska.",
    imageAlt: "Wnętrze salonu: fotele barberskie przy betonowej ścianie",
    facts: "SIMPLE w\u00a0liczbach",
    factItems: [
      { figure: "3", title: "Salony w\u00a0Poznaniu", text: "Bukowska 78, Świerzawska 4, Katowicka 55B" },
      { figure: "5,0", title: "Średnia ocena", text: "Ponad 14 700 opinii o\u00a0trzech salonach" },
      { figure: "2019", title: "Rok założenia", text: "Pierwszy salon otworzyliśmy przy Bukowskiej" },
    ],
    team: "Zespół",
    history: "Historia",
    historyItems: [
      { figure: "2019", title: "Pierwszy salon przy ul.\u00a0Bukowskiej 78" },
      { figure: "2021", title: "Salon Marcelin obok Business Garden" },
      { figure: "2023", title: "Salon przy Katowickiej 55B i\u00a0SIMPLE Academy" },
      { figure: "2026", title: "Ponad 14 700 opinii ze średnią 5,0" },
    ],
  },
  en: {
    title: "About us",
    lead: "We have been cutting hair in Poznań since 2019. Today that means three barbershops, one way of working and our own barber academy.",
    imageAlt: "Barbershop interior: barber chairs by a concrete wall",
    facts: "SIMPLE in numbers",
    factItems: [
      { figure: "3", title: "Barbershops in Poznań", text: "Bukowska 78, Świerzawska 4, Katowicka 55B" },
      { figure: "5.0", title: "Average rating", text: "Over 14,700 reviews across three barbershops" },
      { figure: "2019", title: "Founded", text: "We opened the first barbershop on Bukowska" },
    ],
    team: "The team",
    history: "Our story",
    historyItems: [
      { figure: "2019", title: "The first barbershop at Bukowska 78" },
      { figure: "2021", title: "Marcelin, next to Business Garden" },
      { figure: "2023", title: "Katowicka 55B and SIMPLE Academy" },
      { figure: "2026", title: "Over 14,700 reviews with a 5.0 average" },
    ],
  },
};

export default function AboutPage() {
  const { locale, openBooking } = useSimpleContext();
  const t = TEXT[locale];

  return (
    <>
      <SiteHeader />

      <main>
        <PageHero
          title={t.title}
          text={<p>{t.lead}</p>}
          action={
            <Button bracketed onClick={openBooking}>
              {COPY[locale].book}
            </Button>
          }
          image={{
            src: "/assets/images/editorial/gallery-interior.jpg",
            alt: t.imageAlt,
          }}
        />

        <Section aria-labelledby="facts-heading">
          <Heading id="facts-heading" className={styles.title}>
            {t.facts}
          </Heading>
          <RuledList items={t.factItems} />
        </Section>

        <Section aria-labelledby="team-heading">
          <Heading id="team-heading" className={styles.title}>
            {t.team}
          </Heading>
          <People barbers={BARBERS} locale={locale} showBranch />
        </Section>

        <Section tone="muted" aria-labelledby="history-heading">
          <Heading id="history-heading" className={styles.title}>
            {t.history}
          </Heading>
          <RuledList items={t.historyItems} />
        </Section>
      </main>

      <SiteFooter />
    </>
  );
}
