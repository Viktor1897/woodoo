"use client";

import Image from "next/image";
import { useState } from "react";
import { VACANCY_ROLES, mailtoHref } from "@/data/simple";
import { ButtonLink } from "@/components/ui";
import { useSimpleContext } from "@/components/LocaleProvider";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import styles from "./vacancies.module.css";

export default function VacanciesPage() {
  const { locale } = useSimpleContext();
  const [activeOffset, setActiveOffset] = useState(0);
  const isPl = locale === "pl";

  const orderedRoles = [
    ...VACANCY_ROLES.slice(activeOffset),
    ...VACANCY_ROLES.slice(0, activeOffset),
  ];

  return (
    <div className={styles.page}>
      <SiteHeader />

      <main>
        {/* 1. Monochrome Hero */}
        <section className={styles.hero}>
          <Image
            src="/assets/images/editorial/barber-2.jpg"
            alt="Careers at SIMPLE Barbershop"
            fill
            priority
            sizes="100vw"
            className={styles.heroImg}
          />
          <div className={styles.heroScrim} aria-hidden="true" />
          <div className={styles.heroInner}>
            <div>
              <h1 className={styles.heroTitle}>
                {isPl ? "KARIERA W SIMPLE" : "CAREERS AT SIMPLE"}
              </h1>
              <p className={styles.heroSub}>
                Bukowska 78 · Marcelin · Katowicka 55B
              </p>
            </div>
            <a href={mailtoHref("CV: SIMPLE Barbershop")} className={styles.resumePill}>
              <span>{isPl ? "Wyślij CV" : "Send CV"}</span>
              <span aria-hidden="true">+</span>
            </a>
          </div>
        </section>

        {/* 2. Asymmetric 4-card Bento Grid matching reference */}
        <section className={styles.bentoSection}>
          <div className={styles.container}>
            <div className={styles.bentoHeader}>
              <h2 className={styles.bentoTitle}>
                {isPl
                  ? "REKRUTACJA DO WSZYSTKICH SALONÓW."
                  : "HIRING ACROSS ALL STUDIOS."}
              </h2>
              <p className={styles.bentoSubtitle}>
                {isPl
                  ? "Jeśli nas wybierzesz, możesz mieć pewność — zostaniesz w SIMPLE na długo!"
                  : "Choose us and know for certain — you'll stay with SIMPLE for the long run!"}
              </p>
            </div>

            <div className={styles.bentoGrid}>
              {/* Tall Left Card: Growth Chart */}
              <article className={styles.cardGrowth}>
                <div className={styles.growthVisualBox} aria-hidden="true">
                  <div className={styles.growthBar1} />
                  <div className={styles.growthBar2} />
                  <div className={styles.growthBar3} />
                  <svg
                    viewBox="0 0 300 220"
                    className={styles.growthArrowSvg}
                    fill="none"
                  >
                    <path
                      d="M 42 158 L 118 106 L 154 134 L 246 48"
                      stroke="rgba(255,255,255,0.65)"
                      strokeWidth="18"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M 212 44 L 250 44 L 250 82"
                      stroke="rgba(255,255,255,0.65)"
                      strokeWidth="18"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <h3 className={styles.cardGrowthTitle}>
                  {isPl
                    ? "ROZWÓJ OSOBISTY, KARIERY I ZAWODOWY"
                    : "PERSONAL, CAREER & PROFESSIONAL GROWTH"}
                </h3>
              </article>

              {/* Top-Middle Card: Payouts */}
              <article className={styles.cardPayouts}>
                <div className={styles.payoutIconWrap} aria-hidden="true">
                  <svg viewBox="0 0 80 48" width="76" height="44" fill="none">
                    <rect
                      x="6"
                      y="10"
                      width="68"
                      height="28"
                      rx="4"
                      fill="#ECECEC"
                      stroke="#555555"
                      strokeWidth="2"
                    />
                    <circle cx="40" cy="24" r="7" stroke="#555555" strokeWidth="2" />
                    <path d="M16 18H22M58 30H64" stroke="#555555" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                </div>
                <div>
                  <h3 className={styles.cardPayoutTitle}>
                    {isPl ? "TERMINOWE WYPŁATY" : "ON-TIME PAYOUTS"}
                  </h3>
                  <p className={styles.cardPayoutSub}>
                    {isPl
                      ? "bez opóźnień i stabilny dochód"
                      : "no delays and steady income"}
                  </p>
                </div>
              </article>

              {/* Top-Right Card: Comfortable Workstation */}
              <article className={styles.cardWorkspace}>
                <Image
                  src="/assets/images/editorial/gallery-tools.jpg"
                  alt={isPl ? "Komfortowe stanowisko pracy" : "Comfortable workstation"}
                  fill
                  sizes="(max-width: 960px) 100vw, 33vw"
                  className={styles.cardPhotoImg}
                  style={{ filter: "grayscale(100%) contrast(1.08)" }}
                />
                <div className={styles.cardPhotoScrimTop} aria-hidden="true" />
                <h3 className={styles.cardWorkspaceTitle}>
                  {isPl
                    ? "KOMFORTOWE STANOWISKO PRACY"
                    : "COMFORTABLE WORKSTATION"}
                </h3>
              </article>

              {/* Bottom-Right Wide Card: Friendly Modern Team */}
              <article className={styles.cardTeam}>
                <Image
                  src="/assets/images/editorial/academy-session.jpg"
                  alt={isPl ? "Przyjazny, nowoczesny zespół" : "Friendly modern team"}
                  fill
                  sizes="(max-width: 960px) 100vw, 66vw"
                  className={styles.cardPhotoImg}
                />
                <div className={styles.cardPhotoScrimBottom} aria-hidden="true" />
                <h3 className={styles.cardTeamTitle}>
                  {isPl
                    ? "PRZYJAZNY, NOWOCZESNY I ZGRANY ZESPÓŁ"
                    : "FRIENDLY, MODERN & SUPPORTIVE TEAM"}
                </h3>
              </article>
            </div>
          </div>
        </section>

        {/* 3. Open Roles Slider Row */}
        <section className={styles.rolesSection}>
          <div className={styles.container}>
            <div className={styles.rolesHeader}>
              <h2 className={styles.rolesHeading}>
                {isPl ? "OFERTY PRACY" : "VACANCIES"}
              </h2>
              <div className={styles.rolesArrows}>
                <button
                  type="button"
                  className={styles.arrowBtn}
                  aria-label="Previous role"
                  onClick={() =>
                    setActiveOffset((prev) =>
                      prev === 0 ? VACANCY_ROLES.length - 1 : prev - 1
                    )
                  }
                >
                  ←
                </button>
                <button
                  type="button"
                  className={styles.arrowBtn}
                  aria-label="Next role"
                  onClick={() =>
                    setActiveOffset((prev) => (prev + 1) % VACANCY_ROLES.length)
                  }
                >
                  →
                </button>
              </div>
            </div>

            <div className={styles.rolesGrid}>
              {orderedRoles.map((role) => (
                <article key={role.id} className={styles.roleCard}>
                  <div>
                    <span className={styles.roleIndex}>
                      {role.index} · {role.comp[locale]}
                    </span>
                    <h3 className={styles.roleTitle}>{role.title[locale]}</h3>
                    <p className={styles.roleBranch}>{role.branch[locale]}</p>
                    <p className={styles.roleSummary}>{role.summary[locale]}</p>
                  </div>
                  <ButtonLink
                    href={role.slug ?? mailtoHref(`CV: ${role.title[locale]}`)}
                    size="compact"
                    bracketed
                  >
                    {role.slug
                      ? isPl ? "Szczegóły" : "Details"
                      : isPl ? "Aplikuj" : "Apply"}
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
