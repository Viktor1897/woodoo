"use client";

import Image from "next/image";
import { useState } from "react";
import { BARBERS, COPY, type LocationItem } from "@/data/simple";
import { Button, Heading } from "@/components/ui";
import { useSimpleContext } from "@/components/LocaleProvider";
import { PoznanMap } from "@/components/PoznanMap";
import { ServicesSection } from "@/components/ServicesSection";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import expStyles from "@/components/simple-experience.module.css";
import styles from "@/components/subpages.module.css";

export function BranchDetailClient({ location }: { location: LocationItem }) {
  const { locale, openBooking } = useSimpleContext();
  const [activeMapBranch, setActiveMapBranch] = useState(location.id);
  const isPl = locale === "pl";
  const t = COPY[locale];
  const branchBarbers = BARBERS.filter((b) => b.branchId === location.id);
  const team = branchBarbers.length > 0 ? branchBarbers : BARBERS.slice(0, 2);

  return (
    <div className={styles.page}>
      <SiteHeader />

      <main>
        {/* Full-bleed branch hero */}
        <section className={styles.photoHero}>
          <Image
            src={location.heroImage}
            alt={location.name[locale]}
            fill
            priority
            sizes="100vw"
            className={styles.photoHeroImg}
          />
          <div className={styles.photoHeroScrim} aria-hidden="true" />
          <div className={styles.photoHeroInner}>
            <div>
              <p className={styles.eyebrow}>
                {location.index} · {location.district} · {location.rating}
              </p>
              <Heading as="h1" size="display">
                BARBERSHOP {location.name[locale]}
              </Heading>
              <p className={styles.lead} style={{ color: "rgba(255,255,255,0.88)", marginInline: 0 }}>
                {location.address} · {location.hours[locale]}
              </p>
            </div>
            <Button bracketed onClick={() => openBooking({ branchId: location.id })}>
              {t.branches.book}
            </Button>
          </div>
        </section>

        {/* Reusable Services Section */}
        <ServicesSection branchId={location.id} />

        {/* Interior Lounge + Floating 01 Card */}
        <section className={styles.section}>
          <div className={styles.container}>
            <div className={styles.grid2} style={{ alignItems: "center" }}>
              <div
                style={{
                  position: "relative",
                  aspectRatio: "16 / 10",
                  borderRadius: "15px",
                  overflow: "hidden",
                }}
              >
                <Image
                  src={location.loungeImage}
                  alt={location.name[locale]}
                  fill
                  sizes="(max-width: 900px) 100vw, 50vw"
                  style={{ objectFit: "cover" }}
                />
              </div>

              <div className={styles.card}>
                <span className={styles.cardIndex}>01 · STUDIO</span>
                <h2 className={styles.cardTitle}>{location.name[locale]}</h2>
                <p className={styles.cardText}>{location.loungeNote[locale]}</p>
                <p className={styles.cardText}>
                  <a href={location.phoneHref}>
                    <strong>{location.phone}</strong>
                  </a> · {location.hours[locale]}
                </p>
                <Button
                  size="compact"
                  bracketed
                  onClick={() => openBooking({ branchId: location.id })}
                >
                  {t.branches.book}
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Team at this branch */}
        <section className={styles.section}>
          <div className={styles.container}>
            <Heading className={styles.sectionTitleCenter}>
              {isPl ? "NASZ ZESPÓŁ" : "STUDIO TEAM"}
            </Heading>
            <div className={styles.grid3}>
              {team.map((barber) => (
                <article key={barber.id} className={styles.portraitCard}>
                  <Image
                    src={barber.image}
                    alt={barber.imageAlt[locale]}
                    fill
                    sizes="(max-width: 900px) 100vw, 33vw"
                    className={styles.portraitImg}
                  />
                  <div className={styles.portraitOverlay}>
                    <span className={styles.cardIndex}>{barber.tier}</span>
                    <h3 className={styles.cardTitle}>{barber.name}</h3>
                    <p style={{ margin: 0, fontSize: "0.875rem", opacity: 0.85 }}>
                      {barber.specialty[locale]}
                    </p>
                    <div style={{ marginTop: "0.65rem" }}>
                      <Button
                        size="compact"
                        bracketed
                        onClick={() =>
                          openBooking({
                            branchId: location.id,
                            barberName: barber.name,
                          })
                        }
                      >
                        {t.branches.book}
                      </Button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Zoomed Branch Map */}
        <section className={styles.section}>
          <div className={styles.container}>
            <Heading className={styles.sectionTitleCenter}>
              {location.name[locale]}
            </Heading>
            <div className={expStyles.sectionInner} style={{ paddingInline: 0 }}>
              <PoznanMap
                locale={locale}
                activeId={activeMapBranch}
                onSelect={setActiveMapBranch}
                onBook={(branchId) => openBooking({ branchId })}
                hint={t.branches.mapHint}
                riverLabel={t.branches.river}
                bookLabel={t.branches.book}
                directionsLabel={t.branches.directions}
              />
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
