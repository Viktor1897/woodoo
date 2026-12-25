"use client";

import Image from "next/image";
import { useState } from "react";
import { FRANCHISE_TIERS, mailtoHref } from "@/data/simple";
import { ButtonLink, Heading } from "@/components/ui";
import { useSimpleContext } from "@/components/LocaleProvider";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import styles from "@/components/subpages.module.css";

const OPENING_STEPS = [
  { index: "01", pl: "Podpisanie umowy i wybór strefy wyłączności", en: "Agreement & exclusive territory lock" },
  { index: "02", pl: "Audyt lokalu i projekt architektoniczny", en: "Site audit & architectural blueprint" },
  { index: "03", pl: "Adaptacja wnętrza i dostawa wyposażenia", en: "Fit-out & custom station installation" },
  { index: "04", pl: "Rekrutacja oraz szkolenie w SIMPLE Academy", en: "Hiring & SIMPLE Academy certification" },
  { index: "05", pl: "Kampania startowa i otwarcie salonu", en: "Launch campaign & grand opening" },
];

export default function FranchisePage() {
  const { locale } = useSimpleContext();
  const [tierId, setTierId] = useState(FRANCHISE_TIERS[0].id);
  const [chairs, setChairs] = useState(7);
  const [occupancy, setOccupancy] = useState(72);
  const [rent, setRent] = useState(9500);

  const isPl = locale === "pl";
  const activeTier = FRANCHISE_TIERS.find((t) => t.id === tierId) ?? FRANCHISE_TIERS[0];

  const monthlyRevenue = Math.round(chairs * 24 * 10 * (occupancy / 100) * 105);
  const monthlyProfit = Math.round(monthlyRevenue * 0.34 - rent);

  return (
    <div className={styles.page}>
      <SiteHeader />

      <main className={styles.main}>
        <section className={styles.pageHero}>
          <div className={styles.container}>
            <p className={styles.giantLetters}>S M P L</p>
            <Heading as="h1" size="display">
              {isPl
                ? "FRANCZYZA DLA TYCH, KTÓRZY BUDUJĄ NA WŁASNYCH ZASADACH"
                : "A FRANCHISE FOR THOSE WHO BUILD ON THEIR OWN TERMS"}
            </Heading>
            <p className={styles.lead}>
              {isPl
                ? "Sprawdzony model operacyjny trzech topowych salonów w Poznaniu, wsparcie SIMPLE Academy oraz rozpoznawalny minimalizm."
                : "Proven operating playbook from 3 top-rated Poznań studios, backed by SIMPLE Academy and architectural brand standards."}
            </p>
          </div>
        </section>

        {/* Opening Path */}
        <section className={styles.section}>
          <div className={styles.container}>
            <Heading className={styles.sectionTitleCenter}>
              {isPl ? "ŚCIEŻKA OTWARCIA" : "OPENING ROADMAP"}
            </Heading>
            <div className={styles.grid3}>
              {OPENING_STEPS.map((step) => (
                <article key={step.index} className={styles.card}>
                  <span className={styles.cardIndex}>{step.index}</span>
                  <h2 className={styles.cardTitle}>{isPl ? step.pl : step.en}</h2>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Regional Investment Breakdown */}
        <section className={styles.section}>
          <div className={styles.container}>
            <Heading className={styles.sectionTitleCenter}>
              {isPl ? "ZOSTAŃ PARTNEREM PROJEKTU" : "BECOME A PARTNER"}
            </Heading>

            <div className={styles.pillGroup} style={{ justifyContent: "center", marginBottom: "2rem" }}>
              {FRANCHISE_TIERS.map((tier) => (
                <button
                  key={tier.id}
                  type="button"
                  className={styles.pillBtn}
                  data-active={tier.id === tierId ? "true" : "false"}
                  onClick={() => setTierId(tier.id)}
                >
                  {tier.label[locale]}
                </button>
              ))}
            </div>

            <div className={styles.grid3}>
              <div className={styles.card}>
                <span className={styles.cardIndex}>01 · CAPEX</span>
                <p className={styles.roiBigNum}>{activeTier.investment}</p>
                <p className={styles.cardText}>
                  {isPl ? "Szacowany budżet otwarcia pod klucz" : "Estimated turnkey launch investment"}
                </p>
              </div>
              <div className={styles.card}>
                <span className={styles.cardIndex}>02 · SCALE</span>
                <p className={styles.roiBigNum}>{activeTier.chairs}</p>
                <p className={styles.cardText}>
                  {isPl ? "Optymalna liczba stanowisk w lokalu" : "Recommended barber chairs per studio"}
                </p>
              </div>
              <div className={styles.cardOrange}>
                <span style={{ fontFamily: "var(--font-number)", fontSize: "0.8125rem", fontWeight: 700 }}>
                  03 · ROI
                </span>
                <p style={{ margin: 0, fontFamily: "var(--font-number)", fontSize: "2.25rem", fontWeight: 700 }}>
                  {activeTier.payback} {isPl ? "MSC" : "MOS"}
                </p>
                <p style={{ margin: 0 }}>
                  {isPl ? `Royalty ${activeTier.royalty} od obrotu` : `${activeTier.royalty} revenue royalty`}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Interactive ROI Calculator */}
        <section className={styles.section}>
          <div className={styles.container}>
            <Heading className={styles.sectionTitleCenter}>
              {isPl ? "KALKULATOR ZWROTU" : "ROI CALCULATOR"}
            </Heading>

            <div className={styles.roiShell}>
              <Image
                src="/assets/images/editorial/gallery-interior.jpg"
                alt="SIMPLE studio interior"
                fill
                sizes="100vw"
                className={styles.roiBg}
              />

              <div className={styles.roiGlass}>
                <div>
                  <div className={styles.sliderField}>
                    <div className={styles.sliderHeader}>
                      <span>{isPl ? "Liczba stanowisk" : "Barber chairs"}</span>
                      <span>{chairs}</span>
                    </div>
                    <input
                      type="range"
                      aria-label={isPl ? "Liczba stanowisk" : "Barber chairs"}
                      min={4}
                      max={12}
                      value={chairs}
                      onChange={(e) => setChairs(Number(e.target.value))}
                      className={styles.rangeInput}
                    />
                  </div>

                  <div className={styles.sliderField}>
                    <div className={styles.sliderHeader}>
                      <span>{isPl ? "Obłożenie kalendarza" : "Occupancy rate"}</span>
                      <span>{occupancy}%</span>
                    </div>
                    <input
                      type="range"
                      aria-label={isPl ? "Obłożenie kalendarza" : "Occupancy rate"}
                      min={45}
                      max={95}
                      value={occupancy}
                      onChange={(e) => setOccupancy(Number(e.target.value))}
                      className={styles.rangeInput}
                    />
                  </div>

                  <div className={styles.sliderField}>
                    <div className={styles.sliderHeader}>
                      <span>{isPl ? "Czynsz miesięczny" : "Monthly rent"}</span>
                      <span>{rent.toLocaleString("pl-PL")} PLN</span>
                    </div>
                    <input
                      type="range"
                      aria-label={isPl ? "Czynsz miesięczny" : "Monthly rent"}
                      min={5000}
                      max={20000}
                      step={500}
                      value={rent}
                      onChange={(e) => setRent(Number(e.target.value))}
                      className={styles.rangeInput}
                    />
                  </div>
                </div>

                <div className={styles.roiMetrics}>
                  <div>
                    <p className={styles.eyebrow}>{isPl ? "SZACOWANY PRZYCHÓD / MSC" : "EST. MONTHLY REVENUE"}</p>
                    <p className={styles.roiBigNum}>{monthlyRevenue.toLocaleString("pl-PL")} PLN</p>
                  </div>
                  <div>
                    <p className={styles.eyebrow}>{isPl ? "SZACOWANY ZYSK NETTO / MSC" : "EST. MONTHLY NET PROFIT"}</p>
                    <p className={styles.roiBigNum}>{monthlyProfit.toLocaleString("pl-PL")} PLN</p>
                  </div>
                  <ButtonLink
                    bracketed
                    href={mailtoHref(isPl ? "Franczyza SIMPLE" : "SIMPLE franchise")}
                  >
                    {isPl ? "Otrzymaj prezentację" : "Request pitch deck"}
                  </ButtonLink>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Partners */}
        <section className={styles.section}>
          <div className={styles.container}>
            <Heading className={styles.sectionTitleCenter}>
              {isPl ? "PARTNERZY" : "PARTNERS"}
            </Heading>
            <div className={styles.marqueeRow}>
              {["BOOKSY", "SOLOMON'S", "UPPERCUT", "REUZEL", "SIMPLE ACADEMY"].map((p) => (
                <span key={p} className={styles.partnerPill}>
                  {p}
                </span>
              ))}
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
