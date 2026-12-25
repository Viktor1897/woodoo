"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { APP_SLIDES, COPY, LOCATIONS, PROMOS, type LocationItem } from "@/data/simple";
import { Button, ButtonLink, Heading } from "@/components/ui";
import { useSimpleContext } from "./LocaleProvider";
import { PoznanMap } from "./PoznanMap";
import { ServicesSection } from "./ServicesSection";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";
import styles from "./simple-experience.module.css";

export function SimpleExperience() {
  const { locale, openBooking } = useSimpleContext();
  const [locationView, setLocationView] = useState<"map" | "list">("map");
  const [activeMapBranch, setActiveMapBranch] = useState<LocationItem["id"]>("bukowska");
  const [branchQuery, setBranchQuery] = useState("");
  const [certStageActive, setCertStageActive] = useState(false);
  const [certFocusIndex, setCertFocusIndex] = useState<number | null>(null);
  const certStageRef = useRef<HTMLDivElement | null>(null);
  const t = COPY[locale];

  useEffect(() => {
    const el = certStageRef.current;
    if (!el) return;

    let intervalId: ReturnType<typeof setInterval> | null = null;
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        const isMobile = window.innerWidth < 851;
        if (entry?.isIntersecting && isMobile) {
          setCertStageActive(true);
          let step = 0;
          setCertFocusIndex(0);
          intervalId = setInterval(() => {
            step = (step + 1) % 3;
            setCertFocusIndex(step);
          }, 1200);
        } else {
          setCertStageActive(false);
          setCertFocusIndex(null);
          if (intervalId) {
            clearInterval(intervalId);
            intervalId = null;
          }
        }
      },
      { threshold: 0.35 }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      if (intervalId) clearInterval(intervalId);
    };
  }, []);

  const filteredLocations = LOCATIONS.filter((loc) => {
    const q = branchQuery.trim().toLowerCase();
    if (!q) return true;
    return `${loc.name[locale]} ${loc.district} ${loc.address}`.toLowerCase().includes(q);
  });

  return (
    <div className={styles.page}>
      <SiteHeader />

      <main>
        {/* 1. Full-Bleed 100vh Hero (Betone .main-banner) */}
        <section className={styles.hero} aria-label="SIMPLE Barbershop Poznań">
          <Image
            src="/assets/images/editorial/hero-craft.jpg"
            alt="SIMPLE Barbershop Poznań"
            fill
            priority
            sizes="100vw"
            className={styles.heroBg}
          />
          <div className={styles.heroScrim} aria-hidden="true" />

          <div className={styles.heroInner}>
            <div className={styles.heroBottomLeft}>
              <h1 className={styles.heroTitle}>{t.hero.title}</h1>
              <p className={styles.heroSubtitle}>{t.hero.subtitle}</p>
            </div>

            <div className={styles.heroBottomRight}>
              <div className={styles.heroPromoCard}>
                <p className={styles.heroPromoText}>{t.hero.promoLine}</p>
                <Button
                  variant="dark"
                  bracketed
                  className={styles.heroPromoBtn}
                  onClick={() => openBooking()}
                >
                  {t.hero.cta}
                </Button>
              </div>
            </div>
          </div>

          <Link
            href="/certificate"
            className={styles.heroGiftBadge}
            aria-label={t.certificates.title}
          >
            <span className={styles.heroGiftTop}>SIMPLE.</span>
            <span className={styles.heroGiftSub}>GIFT CARD</span>
          </Link>
        </section>

        {/* 2. Services (7/4 numbered expanding image-tabs + 3-tier price table) */}
        <ServicesSection />

        {/* 3. Gift Certificates (Betone 3D Perspective Fanned Square Cards) */}
        <section className={styles.certSection} aria-labelledby="cert-heading">
          <div className={styles.sectionInner}>
            <Heading id="cert-heading" className={styles.centeredTitle}>
              {t.certificates.title}
            </Heading>

            <div
              ref={certStageRef}
              className={styles.certStage}
              data-active={certStageActive ? "true" : "false"}
            >
              {/* Front card (nth-child 1) */}
              <div
                className={`${styles.certCard} ${styles.certCardFront}`}
                data-focus={certFocusIndex === 0 ? "true" : "false"}
              >
                <div className={styles.certCardHeader}>
                  <span className={styles.certBrand}>SIMPLE.</span>
                  <span className={styles.certCityTag}>POZNAŃ</span>
                </div>
                <div className={styles.certCardArtwork}>
                  <Image
                    src="/assets/images/editorial/gallery-tools.jpg"
                    alt="SIMPLE Gift Certificate"
                    fill
                    sizes="390px"
                    className={styles.certArtImg}
                  />
                </div>
                <div className={styles.certFrontGlass}>
                  <span className={styles.certRecipient}>ALEKSANDER</span>
                  <div className={styles.certFrontRow}>
                    <span className={styles.certWish}>
                      {locale === "pl" ? "NA DOWOLNE USŁUGI" : "FOR ANY SERVICE"}
                    </span>
                    <span className={styles.certNominal}>250 PLN</span>
                  </div>
                </div>
              </div>

              {/* Middle card (nth-child 2) */}
              <div
                className={`${styles.certCard} ${styles.certCardMiddle}`}
                data-focus={certFocusIndex === 1 ? "true" : "false"}
              >
                <div className={styles.certCardHeader}>
                  <span className={styles.certBrand}>SIMPLE.</span>
                  <span className={styles.certCityTag}>GIFT CARD</span>
                </div>
                <div className={styles.certMiddleBody}>
                  <span className={styles.certNominalDark}>350 PLN</span>
                  <span className={styles.certMetaDark}>BUKOWSKA · MARCELIN · KATOWICKA</span>
                </div>
              </div>

              {/* Back card (nth-child 3) */}
              <div
                className={`${styles.certCard} ${styles.certCardBack}`}
                data-focus={certFocusIndex === 2 ? "true" : "false"}
              >
                <div className={styles.certCardHeader}>
                  <span className={styles.certBrand}>SIMPLE.</span>
                  <span className={styles.certCityTag}>VIP EDITION</span>
                </div>
                <div className={styles.certMiddleBody}>
                  <span className={styles.certNominalDark}>500 PLN</span>
                  <span className={styles.certMetaDark}>SIMPLE BARBERSHOP</span>
                </div>
              </div>
            </div>

            <div className={styles.centeredAction}>
              <ButtonLink href="/certificate" bracketed>
                {t.certificates.cta}
              </ButtonLink>
            </div>
          </div>
        </section>

        {/* 4. Mobile App / Booking Carousel with oversized SIMPLE lettering */}
        <section className={styles.appSection} aria-labelledby="app-heading">
          <div className={styles.sectionInner}>
            <Heading id="app-heading" className={styles.centeredTitleMultiline}>
              {t.app.title}
            </Heading>
          </div>

          <div className={styles.appCarouselWrap}>
            <div className={styles.bgWordmark} aria-hidden="true">
              SIMPLE
            </div>
            <div className={styles.appTrack}>
              {APP_SLIDES.map((slide) => (
                <article key={slide.id} className={styles.appCard}>
                  <div className={styles.appCardTop}>
                    <span className={styles.appIndex}>{slide.index}</span>
                    <span className={styles.appTag}>{slide.screenTag}</span>
                  </div>
                  <div className={styles.appPhoneMock}>
                    <span className={styles.appPhoneMetric}>{slide.screenMetric}</span>
                  </div>
                  <div className={styles.appCardFoot}>
                    <h3 className={styles.appCardTitle}>{slide.title[locale]}</h3>
                    <p className={styles.appCardSub}>{slide.subtitle[locale]}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className={styles.appBadges}>
            <ButtonLink
              href="https://booksy.com/pl-pl/"
              target="_blank"
              rel="noopener noreferrer"
              variant="dark"
              size="compact"
            >
              {t.app.appStore}
            </ButtonLink>
            <ButtonLink
              href="https://booksy.com/pl-pl/"
              target="_blank"
              rel="noopener noreferrer"
              variant="secondary"
              size="compact"
            >
              {t.app.googlePlay}
            </ButtonLink>
          </div>
        </section>

        {/* 5. Activate Discount — Glassmorphic Promo Cards over oversized SIMPLE wordmark */}
        <section className={styles.promoSection} aria-labelledby="promo-heading">
          <div className={styles.sectionInner}>
            <Heading id="promo-heading" className={styles.centeredTitle}>
              {t.promos.title}
            </Heading>
          </div>

          <div className={styles.promoCarouselWrap}>
            <div className={styles.bgWordmark} aria-hidden="true">
              SIMPLE
            </div>
            <div className={styles.promoTrack}>
              {PROMOS.map((promo) => (
                <article key={promo.id} className={styles.promoGlassCard}>
                  <span className={styles.promoBadge}>{promo.badge[locale]}</span>
                  <h3 className={styles.promoTitle}>{promo.title[locale]}</h3>
                  <p className={styles.promoSub}>{promo.subtitle[locale]}</p>
                  {promo.code ? (
                    <div className={styles.promoCodeRow}>
                      <span>{t.promos.copyCode}</span>
                      <strong>{promo.code}</strong>
                    </div>
                  ) : null}
                  <Button
                    size="compact"
                    bracketed
                    onClick={() => openBooking()}
                    className={styles.promoBtn}
                  >
                    {t.hero.cta}
                  </Button>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 6. Full-Width Warm Taupe Sister/Academy Strip (#674E47 with 1px #E3E3E3 inset lines) */}
        <Link href="/academy" className={styles.academyStrip}>
          <span className={styles.academyStripLineTop} aria-hidden="true" />
          <span className={styles.academyStripInner}>
            <span className={styles.academyStripKicker}>{t.academyStrip.kicker}</span>
            <span className={styles.academyStripTitle}>{t.academyStrip.title}</span>
            <span className={styles.academyStripCta}>[ {t.academyStrip.cta} ]</span>
          </span>
          <span className={styles.academyStripLineBottom} aria-hidden="true" />
        </Link>

        {/* 7. Branches Nearby (Search + LISTA/MAPA toggle + Map/List) */}
        <section id="locations" className={styles.branchesSection} aria-labelledby="branches-heading">
          <div className={styles.sectionInner}>
            <Heading id="branches-heading" className={styles.centeredTitle}>
              {t.branches.title}
            </Heading>

            <div className={styles.branchesControls}>
              <input
                type="search"
                value={branchQuery}
                onChange={(e) => setBranchQuery(e.target.value)}
                placeholder={t.branches.searchPlaceholder}
                aria-label={t.branches.searchPlaceholder}
                className={styles.branchSearchInput}
              />

              <div className={styles.branchesRightControls}>
                <span className={styles.cityBadge}>{t.branches.cityLabel}</span>
                <div className={styles.viewToggle} role="group" aria-label="View mode">
                  <button
                    type="button"
                    className={styles.viewToggleBtn}
                    data-active={locationView === "list" ? "true" : "false"}
                    onClick={() => setLocationView("list")}
                  >
                    {t.branches.listToggle}
                  </button>
                  <button
                    type="button"
                    className={styles.viewToggleBtn}
                    data-active={locationView === "map" ? "true" : "false"}
                    onClick={() => setLocationView("map")}
                  >
                    {t.branches.mapToggle}
                  </button>
                </div>
              </div>
            </div>

            {filteredLocations.length === 0 ? (
              <p role="status" className={styles.branchesEmpty}>
                {t.branches.noResults}
              </p>
            ) : locationView === "map" ? (
              <PoznanMap
                locale={locale}
                locations={filteredLocations}
                activeId={activeMapBranch}
                onSelect={setActiveMapBranch}
                onBook={(branchId) => openBooking({ branchId })}
                hint={t.branches.mapHint}
                riverLabel={t.branches.river}
                bookLabel={t.branches.book}
                directionsLabel={t.branches.directions}
              />
            ) : (
              <div className={styles.branchesGrid}>
                {filteredLocations.map((loc) => (
                  <article key={loc.id} className={styles.branchCard}>
                    <div className={styles.branchCardTop}>
                      <span className={styles.branchCardIndex}>{loc.index}</span>
                      <span className={styles.branchCardDistrict}>{loc.district}</span>
                    </div>
                    <h3 className={styles.branchCardTitle}>{loc.name[locale]}</h3>
                    <p className={styles.branchCardAddr}>{loc.address}</p>
                    <p className={styles.branchCardNote}>{loc.note[locale]}</p>
                    <p className={styles.branchCardHours}>
                      {loc.hours[locale]} · {loc.rating}
                    </p>
                    <div className={styles.branchCardActions}>
                      <Button
                        size="compact"
                        bracketed
                        onClick={() => openBooking({ branchId: loc.id })}
                      >
                        {t.branches.book}
                      </Button>
                      <ButtonLink
                        href={`/locations/${loc.id}`}
                        size="compact"
                        variant="secondary"
                      >
                        {t.branches.openBranch}
                      </ButtonLink>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
