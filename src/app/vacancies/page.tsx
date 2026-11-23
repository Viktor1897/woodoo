"use client";

import Image from "next/image";
import { VACANCY_ROLES } from "@/data/simple";
import { Button, ButtonLink, Heading } from "@/components/ui";
import { useSimpleContext } from "@/components/LocaleProvider";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import styles from "@/components/subpages.module.css";

export default function VacanciesPage() {
  const { locale, openBooking } = useSimpleContext();
  const isPl = locale === "pl";

  return (
    <div className={styles.page}>
      <SiteHeader />

      <main>
        <section className={styles.photoHero}>
          <Image
            src="/assets/images/editorial/barber-2.jpg"
            alt="Careers at SIMPLE Barbershop"
            fill
            priority
            sizes="100vw"
            className={styles.photoHeroImg}
            style={{ filter: "grayscale(100%) contrast(1.06)" }}
          />
          <div className={styles.photoHeroScrim} aria-hidden="true" />
          <div className={styles.photoHeroInner}>
            <div>
              <p className={styles.eyebrow}>BUKOWSKA · MARCELIN · KATOWICKA</p>
              <Heading as="h1" size="display">
                {isPl ? "KARIERA W SIMPLE" : "CAREERS AT SIMPLE"}
              </Heading>
            </div>
            <Button bracketed onClick={() => openBooking()}>
              {isPl ? "Wyślij CV +" : "Send CV +"}
            </Button>
          </div>
        </section>

        {/* Asymmetric 4-card bento grid */}
        <section className={styles.section}>
          <div className={styles.container}>
            <Heading className={styles.sectionTitleCenter}>
              {isPl ? "REKRUTACJA DO WSZYSTKICH SALONÓW" : "HIRING ACROSS ALL STUDIOS"}
            </Heading>

            <div className={styles.grid2}>
              <div className={styles.cardOrange}>
                <span style={{ fontFamily: "var(--font-number)", fontSize: "0.8125rem", fontWeight: 700 }}>
                  01 · GROWTH
                </span>
                <h2 className={styles.cardTitle}>
                  {isPl ? "PEŁNE OBŁOŻENIE I ROZWÓJ" : "FULL BOOKS & CAREER PATH"}
                </h2>
                <p style={{ margin: 0 }}>
                  {isPl
                    ? "14 700+ opinii i stały napływ nowych klientów w Poznaniu."
                    : "14,700+ verified reviews and steady daily foot traffic."}
                </p>
              </div>

              <div className={styles.card}>
                <span className={styles.cardIndex}>02 · PAYOUTS</span>
                <h2 className={styles.cardTitle}>
                  {isPl ? "TERMINOWE WYPŁATY" : "ON-TIME PAYOUTS"}
                </h2>
                <p className={styles.cardText}>
                  {isPl
                    ? "Przejrzysty procent od usług, kosmetyków i 100% napiwków."
                    : "Transparent service commission, retail bonus, and 100% of tips."}
                </p>
              </div>

              <div className={styles.card}>
                <span className={styles.cardIndex}>03 · WORKSPACE</span>
                <h2 className={styles.cardTitle}>
                  {isPl ? "KOMFORTOWE STANOWISKO" : "ERGONOMIC STATIONS"}
                </h2>
                <p className={styles.cardText}>
                  {isPl
                    ? "Profesjonalne fotele, oświetlenie dzienne i wsparcie recepcji."
                    : "Architectural lighting, premium chairs, and dedicated front desk."}
                </p>
              </div>

              <div className={styles.card} style={{ padding: 0, overflow: "hidden", minHeight: "220px", position: "relative" }}>
                <Image
                  src="/assets/images/editorial/gallery-tools.jpg"
                  alt="SIMPLE tools"
                  fill
                  sizes="(max-width: 900px) 100vw, 45vw"
                  style={{ objectFit: "cover" }}
                />
              </div>
            </div>
          </div>
        </section>

        {/* Vacancies List */}
        <section className={styles.section}>
          <div className={styles.container}>
            <Heading className={styles.sectionTitleCenter}>
              {isPl ? "OTWARTE STANOWISKA" : "OPEN ROLES"}
            </Heading>
            <div className={styles.grid3}>
              {VACANCY_ROLES.map((role) => (
                <article key={role.id} className={styles.card}>
                  <span className={styles.cardIndex}>
                    {role.index} · {role.comp}
                  </span>
                  <h2 className={styles.cardTitle}>{role.title[locale]}</h2>
                  <p className={styles.cardText}>{role.branch[locale]}</p>
                  <p className={styles.cardText}>{role.summary[locale]}</p>
                  <ButtonLink href={role.slug} size="compact" bracketed>
                    {isPl ? "Szczegóły" : "Role details"}
                  </ButtonLink>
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
