"use client";

import { mailtoHref } from "@/data/simple";
import { ButtonLink, Heading, RuledList, Section } from "@/components/ui";
import { useSimpleContext } from "@/components/LocaleProvider";
import { PageHero } from "@/components/PageHero";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import styles from "@/components/subpages.module.css";

const TEXT = {
  pl: {
    title: "Barber / Top Barber",
    lead: "Szukamy barberów, którzy cenią czyste cięcie, spokojną atmosferę i\u00a0czas gościa.",
    cta: "Aplikuj",
    imageAlt: "Barber z zespołu SIMPLE",
    conditions: "Warunki",
    pay: { figure: "50%", title: "Od każdej usługi", text: "Napiwki w\u00a0całości zostają u\u00a0Ciebie" },
    offers: [
      "Elastyczny grafik zmianowy",
      "Szkolenia w\u00a0SIMPLE Academy",
      "Darmowy parking i\u00a0dobra kawa",
      "Pełne wsparcie recepcji i\u00a0marketingu",
      "Ścieżka awansu: Barber, Top Barber, Premium Barber",
    ],
    duties: "Obowiązki",
    dutyItems: [
      "Strzyżenie męskie i\u00a0modelowanie brody",
      "Konsultacja: fryzura dopasowana do kształtu głowy i\u00a0wzrostu włosów",
      "Punktualność i\u00a0czyste stanowisko",
      "Dobór kosmetyków do codziennej stylizacji w\u00a0domu",
    ],
  },
  en: {
    title: "Barber / Top Barber",
    lead: "We are looking for barbers who value a clean cut, a calm atmosphere and the guest's time.",
    cta: "Apply",
    imageAlt: "A barber from the SIMPLE team",
    conditions: "What we offer",
    pay: { figure: "50%", title: "Of every service", text: "You keep all of your tips" },
    offers: [
      "Flexible shifts",
      "Training at SIMPLE Academy",
      "Free parking and good coffee",
      "Full front desk and marketing support",
      "A clear path: Barber, Top Barber, Premium Barber",
    ],
    duties: "What you will do",
    dutyItems: [
      "Men's haircuts and beard shaping",
      "Consultations: a cut that suits the head shape and hair growth",
      "Being on time and keeping your station clean",
      "Recommending products for everyday styling at home",
    ],
  },
};

const numbered = (titles: string[]) =>
  titles.map((title, i) => ({ figure: String(i + 1).padStart(2, "0"), title }));

export default function BarberVacancyPage() {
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
              variant="secondary"
              bracketed
              href={mailtoHref("CV: Barber / Top Barber")}
            >
              {t.cta}
            </ButtonLink>
          }
          image={{
            src: "/assets/images/editorial/barber-1.jpg",
            alt: t.imageAlt,
            position: "50% 20%",
          }}
        />

        <Section aria-labelledby="conditions-heading">
          <Heading id="conditions-heading" className={styles.title}>
            {t.conditions}
          </Heading>
          <RuledList items={[t.pay]} />
          <RuledList size="compact" items={numbered(t.offers)} />
        </Section>

        <Section tone="muted" aria-labelledby="duties-heading">
          <Heading id="duties-heading" className={styles.title}>
            {t.duties}
          </Heading>
          <RuledList size="compact" items={numbered(t.dutyItems)} />
        </Section>
      </main>

      <SiteFooter />
    </>
  );
}
