"use client";

import Image from "next/image";
import { BARBERS } from "@/data/simple";
import { Button, ButtonLink, Heading } from "@/components/ui";
import { useSimpleContext } from "@/components/LocaleProvider";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import styles from "@/components/subpages.module.css";

const TIMELINE = [
  { year: "2019", pl: "Pierwszy salon przy ul. Bukowskiej 78", en: "First studio opened at Bukowska 78" },
  { year: "2021", pl: "Otwarcie studia Marcelin przy Business Garden", en: "Marcelin studio launched near Business Garden" },
  { year: "2023", pl: "Flagowy salon Katowicka 55B + SIMPLE Academy", en: "Flagship Katowicka 55B + SIMPLE Academy" },
  { year: "2026", pl: "14 700+ zweryfikowanych opinii 5.0 ★ w Poznaniu", en: "14,700+ verified 5.0 ★ reviews in Poznań" },
];

export default function AboutPage() {
  const { locale, openBooking } = useSimpleContext();
  const isPl = locale === "pl";

  return (
    <div className={styles.page}>
      <SiteHeader />

      <main>
        <section className={styles.photoHero}>
          <Image
            src="/assets/images/editorial/gallery-interior.jpg"
            alt="SIMPLE Barbershop team and studio"
            fill
            priority
            sizes="100vw"
            className={styles.photoHeroImg}
          />
          <div className={styles.photoHeroScrim} aria-hidden="true" />
          <div className={styles.photoHeroInner}>
            <div>
              <p className={styles.eyebrow}>POZNAŃ · EST. 2019</p>
              <Heading as="h1" size="display">
                {isPl ? "SIMPLE W TWARZACH" : "THE PEOPLE OF SIMPLE"}
              </Heading>
            </div>
            <Button bracketed onClick={() => openBooking()}>
              {isPl ? "Umów wizytę" : "Book a visit"}
            </Button>
          </div>
        </section>

        {/* Oversized Light-Gray Stats */}
        <section className={styles.section}>
          <div className={styles.container}>
            <div className={styles.grid3}>
              <div className={styles.card}>
                <p className={styles.statBig}>3</p>
                <h2 className={styles.cardTitle}>
                  {isPl ? "STUDIA W POZNANIU" : "POZNAŃ STUDIOS"}
                </h2>
                <p className={styles.cardText}>Bukowska 78 · Świerzawska 4 · Katowicka 55B</p>
              </div>
              <div className={styles.card}>
                <p className={styles.statBig}>5.0★</p>
                <h2 className={styles.cardTitle}>
                  {isPl ? "14 700+ OPINII" : "14,700+ REVIEWS"}
                </h2>
                <p className={styles.cardText}>
                  {isPl ? "Najwyżej oceniana sieć w mieście" : "Highest-rated barbershop network in the city"}
                </p>
              </div>
              <div className={styles.card}>
                <p className={styles.statBig}>7+</p>
                <h2 className={styles.cardTitle}>
                  {isPl ? "LAT DOŚWIADCZENIA" : "YEARS OF CRAFT"}
                </h2>
                <p className={styles.cardText}>
                  {isPl ? "Własna akademia i standard cięcia" : "In-house academy and cutting architecture"}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Team Grid */}
        <section className={styles.section}>
          <div className={styles.container}>
            <Heading className={styles.sectionTitleCenter}>
              {isPl ? "ZESPÓŁ SIMPLE" : "MEET THE TEAM"}
            </Heading>
            <div className={styles.grid4}>
              {BARBERS.map((barber) => (
                <article key={barber.id} className={styles.portraitCard}>
                  <Image
                    src={barber.image}
                    alt={barber.imageAlt[locale]}
                    fill
                    sizes="(max-width: 900px) 100vw, 25vw"
                    className={styles.portraitImg}
                  />
                  <div className={styles.portraitOverlay}>
                    <span className={styles.cardIndex}>{barber.tier}</span>
                    <h3 className={styles.cardTitle} style={{ fontSize: "1.15rem" }}>
                      {barber.name}
                    </h3>
                    <p style={{ margin: 0, fontSize: "0.8125rem", opacity: 0.82 }}>
                      {barber.branchName}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Growth Timeline */}
        <section className={styles.section}>
          <div className={styles.container}>
            <Heading className={styles.sectionTitleCenter}>
              {isPl ? "ŚCIEŻKA WZROSTU" : "GROWTH TIMELINE"}
            </Heading>
            <div className={styles.grid4}>
              {TIMELINE.map((item) => (
                <article key={item.year} className={styles.card}>
                  <span className={styles.cardIndex}>{item.year}</span>
                  <p className={styles.cardText} style={{ fontWeight: 600, color: "var(--color-text)" }}>
                    {isPl ? item.pl : item.en}
                  </p>
                </article>
              ))}
            </div>

            <div style={{ display: "flex", justifyContent: "center", marginTop: "3rem" }}>
              <ButtonLink href="/franchise" bracketed>
                {isPl ? "Chcesz otworzyć franczyzę?" : "Interested in a franchise?"}
              </ButtonLink>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
