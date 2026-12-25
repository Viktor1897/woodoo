"use client";

import Image from "next/image";
import { mailtoHref } from "@/data/simple";
import { ButtonLink, Heading } from "@/components/ui";
import { useSimpleContext } from "@/components/LocaleProvider";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import styles from "@/components/subpages.module.css";

const RESPONSIBILITIES = [
  { index: "01", pl: "Precyzyjne strzyżenia męskie i geometria brody", en: "Precision men's haircuts & beard geometry" },
  { index: "02", pl: "Konsultacja dopasowana do kształtu głowy i wzrostu włosów", en: "Tailored consultation based on cranial shape & hair growth" },
  { index: "03", pl: "Punktualność i utrzymanie czystości stanowiska", en: "Punctuality and spotless station discipline" },
  { index: "04", pl: "Dobór kosmetyków do codziennej stylizacji w domu", en: "Practical home-styling & product recommendations" },
];

const CONDITIONS = [
  { index: "01", pl: "50% od usług + 100% napiwków", en: "50% service commission + 100% tips" },
  { index: "02", pl: "Elastyczny grafik zmianowy", en: "Flexible shift schedule" },
  { index: "03", pl: "Szkolenia w SIMPLE Academy", en: "Ongoing SIMPLE Academy workshops" },
  { index: "04", pl: "Darmowy parking i kawa speciality", en: "Free parking & speciality coffee" },
  { index: "05", pl: "Pełne wsparcie recepcji i marketingu", en: "Full front-desk & marketing support" },
  { index: "06", pl: "Ścieżka awansu: Barber → Top → Premium", en: "Clear growth path: Barber → Top → Premium" },
];

export default function BarberVacancyPage() {
  const { locale } = useSimpleContext();
  const isPl = locale === "pl";

  return (
    <div className={styles.page}>
      <SiteHeader />

      <main className={styles.main}>
        <section className={styles.section}>
          <div className={styles.container}>
            <div className={styles.grid2} style={{ alignItems: "center" }}>
              <div>
                <p className={styles.eyebrow}>SIMPLE · {isPl ? "OFERTA PRACY" : "ROLE DETAIL"}</p>
                <Heading as="h1" size="display">
                  BARBER / TOP BARBER
                </Heading>
                <p className={styles.lead} style={{ marginInline: 0 }}>
                  {isPl
                    ? "Szukamy rzemieślników, którzy cenią czyste cięcie, spokojną atmosferę i szacunek do czasu gościa."
                    : "We're looking for craftspeople who value clean geometry, calm studio energy, and respect for every guest's time."}
                </p>
                <div style={{ marginTop: "2rem" }}>
                  <ButtonLink bracketed href={mailtoHref("CV: Barber / Top Barber")}>
                    {isPl ? "Aplikuj teraz" : "Apply now"}
                  </ButtonLink>
                </div>
              </div>

              <div className={styles.portraitCard}>
                <Image
                  src="/assets/images/editorial/barber-1.jpg"
                  alt="Barber at SIMPLE"
                  fill
                  sizes="(max-width: 900px) 100vw, 45vw"
                  className={styles.portraitImg}
                />
                <div className={styles.portraitOverlay}>
                  <span className={styles.cardIndex}>BUKOWSKA · MARCELIN · KATOWICKA</span>
                  <h2 className={styles.cardTitle}>50% + TIPS</h2>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.container}>
            <Heading className={styles.sectionTitleCenter}>
              {isPl ? "OBOWIĄZKI" : "RESPONSIBILITIES"}
            </Heading>
            <div className={styles.grid4}>
              {RESPONSIBILITIES.map((item) => (
                <article key={item.index} className={styles.card}>
                  <span className={styles.cardIndex}>{item.index}</span>
                  <h3 className={styles.cardTitle} style={{ fontSize: "1.1rem" }}>
                    {isPl ? item.pl : item.en}
                  </h3>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.container}>
            <Heading className={styles.sectionTitleCenter}>
              {isPl ? "WARUNKI WSPÓŁPRACY" : "WHAT WE OFFER"}
            </Heading>
            <div className={styles.grid3}>
              {CONDITIONS.map((item) => (
                <article key={item.index} className={styles.card}>
                  <span className={styles.cardIndex}>{item.index}</span>
                  <p className={styles.cardText} style={{ fontWeight: 600, color: "var(--color-text)" }}>
                    {isPl ? item.pl : item.en}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
