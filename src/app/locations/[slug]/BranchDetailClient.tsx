"use client";

import Image from "next/image";
import { BARBERS, COPY, type LocationItem } from "@/data/simple";
import { ButtonLink, Heading, Section } from "@/components/ui";
import { useSimpleContext } from "@/components/LocaleProvider";
import { PageHero } from "@/components/PageHero";
import { People } from "@/components/People";
import { SalonDetails } from "@/components/SalonDetails";
import { SalonMap } from "@/components/SalonMap";
import { ServicesSection } from "@/components/ServicesSection";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import salonStyles from "@/components/salons.module.css";
import styles from "@/components/subpages.module.css";

const TEXT = {
  pl: { about: "O\u00a0salonie", team: "Zespół", contact: "Jak do nas trafić" },
  en: { about: "About this barbershop", team: "The team", contact: "How to find us" },
};

export function BranchDetailClient({ location }: { location: LocationItem }) {
  const { locale } = useSimpleContext();
  const t = TEXT[locale];
  const team = BARBERS.filter((barber) => barber.branchId === location.id);

  return (
    <>
      <SiteHeader />

      <main>
        <PageHero
          wide
          title={location.name}
          text={
            <>
              <p>{location.address}</p>
              <p>{location.hours[locale]}</p>
            </>
          }
          action={
            <ButtonLink
              href={location.booksyUrl}
              target="_blank"
              rel="noopener noreferrer"
              bracketed
            >
              {COPY[locale].book}
            </ButtonLink>
          }
          image={{ src: location.heroImage, alt: location.heroImageAlt[locale] }}
        />

        <ServicesSection />

        <Section aria-labelledby="about-heading">
          <div className={styles.split}>
            <div className={styles.photo}>
              <Image
                src={location.loungeImage}
                alt={location.loungeImageAlt[locale]}
                fill
                sizes="(max-width: 900px) 100vw, 50vw"
              />
            </div>
            <div className={styles.content}>
              <Heading id="about-heading">{t.about}</Heading>
              <p className={styles.lead}>{location.loungeNote[locale]}</p>
            </div>
          </div>
        </Section>

        <Section aria-labelledby="team-heading">
          <Heading id="team-heading" className={styles.title}>
            {t.team}
          </Heading>
          <People barbers={team} locale={locale} />
        </Section>

        <Section aria-labelledby="contact-heading">
          <Heading id="contact-heading" className={styles.title}>
            {t.contact}
          </Heading>
          <div className={salonStyles.split}>
            <SalonMap locale={locale} locations={[location]} activeId={location.id} />
            <div className={salonStyles.panel} data-theme="dark">
              <div className={salonStyles.panelBody}>
                <SalonDetails location={location} locale={locale} showPageLink={false} />
              </div>
            </div>
          </div>
        </Section>
      </main>

      <SiteFooter />
    </>
  );
}
