"use client";

import { ACADEMY_URL, COPY, SOCIAL_LINKS } from "@/data/simple";
import { ButtonLink, Container, Heading } from "@/components/ui";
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
  const { locale } = useSimpleContext();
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
              <ButtonLink
                bracketed
                href={SOCIAL_LINKS.booksy}
                target="_blank"
                rel="noopener noreferrer"
              >
                {t.book}
              </ButtonLink>
            </div>
          </Container>
        </section>

        <ServicesSection />
        <SalonsSection />
        <GiftSection />

        <PageHero
          as="h2"
          tone="academy"
          wide
          title="SIMPLE ACADEMY"
          text={<p>{t.academy.text}</p>}
          action={
            <ButtonLink
              variant="secondary"
              bracketed
              href={ACADEMY_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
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
