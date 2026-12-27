"use client";

import { COPY, PROMOS } from "@/data/simple";
import { Button, ButtonLink, Container, Heading, RuledList, Section } from "@/components/ui";
import { GiftSection } from "./GiftSection";
import { useSimpleContext } from "./LocaleProvider";
import { PageHero } from "./PageHero";
import { SalonsSection } from "./SalonsSection";
import { ServicesSection } from "./ServicesSection";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";
import { SiteImage } from "./SiteImage";
import styles from "./simple-experience.module.css";

export function SimpleExperience() {
  const { locale, openBooking } = useSimpleContext();
  const t = COPY[locale];

  return (
    <div className={styles.page}>
      <SiteHeader tone="overlay" />

      <main>
        <section className={styles.hero} data-theme="dark" aria-labelledby="hero-heading">
          <div className={styles.shot}>
            <div className={styles.shotFrame}>
              <SiteImage
                src="/assets/images/background.jpg"
                alt={t.hero.imageAlt}
                fill
                preload
                sizes="(min-width: 1520px) 1520px, 100vw"
              />
            </div>
          </div>
          <Container className={styles.heroBody}>
            <Heading as="h1" size="display" id="hero-heading">
              {t.hero.title}
            </Heading>
            <div className={styles.heroAction}>
              <p>
                {t.hero.places}
                <br />
                {t.hero.subtitle} <span className={styles.hours}>09:00–21:00</span>
              </p>
              <Button bracketed onClick={openBooking} data-hero-action="">
                {t.book}
              </Button>
              <p className={styles.promo}>
                {t.hero.promoBefore} <strong>−20%</strong> {t.hero.promoAfter}
              </p>
            </div>
          </Container>
        </section>

        <ServicesSection />
        <SalonsSection />
        <GiftSection />

        <Section tone="muted" aria-labelledby="promos-heading">
          <Heading id="promos-heading" className={styles.sectionTitle}>
            {t.promos.title}
          </Heading>
          <RuledList
            items={PROMOS.map((promo) => ({
              figure: promo.value,
              title: promo.title[locale],
              text: promo.terms[locale],
            }))}
          />
        </Section>

        <PageHero
          as="h2"
          tone="academy"
          wide
          title="SIMPLE ACADEMY"
          text={<p>{t.academy.text}</p>}
          action={
            <ButtonLink href="/academy" variant="secondary" bracketed>
              {t.academy.cta}
            </ButtonLink>
          }
          image={{
            src: "/assets/images/photos/academy-class.jpg",
            alt: t.academy.imageAlt,
            position: "50% 30%",
          }}
        />
      </main>

      <SiteFooter />
    </div>
  );
}
