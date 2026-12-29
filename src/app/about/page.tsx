"use client";

import { COPY, SOCIAL_LINKS, TEAM } from "@/data/simple";
import { ButtonLink, Heading, RuledList, Section } from "@/components/ui";
import { useSimpleContext } from "@/components/LocaleProvider";
import { PageHero } from "@/components/PageHero";
import { People } from "@/components/People";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteImage } from "@/components/SiteImage";
import styles from "@/components/subpages.module.css";

const TEXT = {
  pl: {
    title: "O nas",
    lead: "Trzy salony w\u00a0Poznaniu i\u00a0własna akademia barberska. W\u00a0branży jesteśmy od 2016 roku.",
    imageAlt: "Neon SIMPLE nad zieloną ścianą w\u00a0salonie",
    facts: "SIMPLE w\u00a0liczbach",
    factItems: [
      { figure: "3", title: "Salony w\u00a0Poznaniu", text: "Bukowska 78, Świerzawska 4, Katowicka 55B" },
      { figure: "5,0", title: "Średnia ocena na Booksy", text: "Ponad 14 700 opinii o\u00a0trzech salonach" },
      { figure: "2016", title: "Początek w\u00a0branży", text: "Od tego roku strzyżemy, a\u00a0później zaczęliśmy też uczyć" },
    ],
    team: "Zespół",
    approach: "Jak pracujemy",
    approachText:
      "Dobieramy fryzurę do Ciebie, doradzamy stylizację i\u00a0uczymy, jak ją ułożyć. Student i\u00a0biznesmen czują się u\u00a0nas tak samo dobrze.",
    approachImageAlt: "Barber strzyże klienta, obok drugi gość z\u00a0ciepłym ręcznikiem na twarzy",
    guestItems: [
      { figure: "01", title: "Kawa i\u00a0herbata na czas oczekiwania" },
      { figure: "02", title: "Szybkie, bezpłatne Wi-Fi" },
      { figure: "03", title: "Bezpłatny parking dla klientów" },
    ],
  },
  en: {
    title: "About us",
    lead: "Three barbershops in Poznań and our own barber academy. We have been in the trade since 2016.",
    imageAlt: "The SIMPLE neon sign above a green wall in the barbershop",
    facts: "SIMPLE in numbers",
    factItems: [
      { figure: "3", title: "Barbershops in Poznań", text: "Bukowska 78, Świerzawska 4, Katowicka 55B" },
      { figure: "5.0", title: "Average rating on Booksy", text: "Over 14,700 reviews across three barbershops" },
      { figure: "2016", title: "Our start in the trade", text: "We have been cutting hair since then and later began to teach" },
    ],
    team: "The team",
    approach: "How we work",
    approachText:
      "We find a cut that suits you, advise on styling and show you how to do it yourself. Students and businessmen feel equally at home here.",
    approachImageAlt: "A barber cutting hair while another guest relaxes under a hot towel",
    guestItems: [
      { figure: "01", title: "Coffee and tea while you wait" },
      { figure: "02", title: "Fast, free Wi-Fi" },
      { figure: "03", title: "Free parking for clients" },
    ],
  },
};

export default function AboutPage() {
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
            <ButtonLink
              bracketed
              href={SOCIAL_LINKS.booksy}
              target="_blank"
              rel="noopener noreferrer"
            >
              {COPY[locale].book}
            </ButtonLink>
          }
          image={{
            src: "/assets/images/photos/neon-sign.jpg",
            alt: t.imageAlt,
            position: "50% 12%",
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
          <People members={TEAM} locale={locale} />
        </Section>

        <Section tone="muted" aria-labelledby="approach-heading">
          <div className={styles.split}>
            <div className={styles.photo} data-shape="portrait">
              <SiteImage
                src="/assets/images/photos/hot-towel.jpg"
                alt={t.approachImageAlt}
                fill
                sizes="(max-width: 900px) 100vw, 50vw"
              />
            </div>
            <div className={styles.content}>
              <Heading id="approach-heading">{t.approach}</Heading>
              <p className={styles.lead}>{t.approachText}</p>
              <RuledList size="compact" items={t.guestItems} />
            </div>
          </div>
        </Section>
      </main>

      <SiteFooter />
    </>
  );
}
