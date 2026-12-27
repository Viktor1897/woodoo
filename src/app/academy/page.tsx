"use client";

import Image from "next/image";
import { ACADEMY_COURSES, BARBERS, COPY, mailtoHref } from "@/data/simple";
import { ButtonLink, Card, Eyebrow, Heading, Section, SpecList } from "@/components/ui";
import { useSimpleContext } from "@/components/LocaleProvider";
import { PageHero } from "@/components/PageHero";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import styles from "@/components/subpages.module.css";

const TEXT = {
  pl: {
    lead: "Uczymy barberów przy Katowickiej 55B w\u00a0Poznaniu, w\u00a0salonie, który pracuje każdego dnia.",
    cta: "Zapisz się na kurs",
    courses: "Kursy",
    duration: "Czas trwania",
    price: "Cena",
    ask: "Zapytaj o\u00a0miejsce",
    practice: "Praktyka na żywych modelach",
    practiceText:
      "80% czasu spędzasz przy fotelu. Najlepsi absolwenci mają gwarancję stażu i\u00a0pracy w\u00a0salonach SIMPLE w\u00a0Poznaniu.",
    educator: "Główny edukator",
  },
  en: {
    lead: "We train barbers at Katowicka 55B in Poznań, inside a barbershop that is open every day.",
    cta: "Apply for a course",
    courses: "Courses",
    duration: "Duration",
    price: "Price",
    ask: "Ask about a place",
    practice: "Practice on live models",
    practiceText:
      "You spend 80% of the time behind the chair. The best graduates are guaranteed an internship and a job at SIMPLE barbershops in Poznań.",
    educator: "Lead educator",
  },
};

export default function AcademyPage() {
  const { locale } = useSimpleContext();
  const t = TEXT[locale];
  const educator = BARBERS[0];
  const priceFormat = new Intl.NumberFormat(locale === "pl" ? "pl-PL" : "en-GB", {
    // Polish leaves four-digit numbers ungrouped by default, the rest of the site groups them
    useGrouping: "always",
  });

  return (
    <>
      <SiteHeader tone="academy" />

      <main>
        <PageHero
          tone="academy"
          wide
          title="SIMPLE ACADEMY"
          text={<p>{t.lead}</p>}
          action={
            <ButtonLink variant="secondary" bracketed href={mailtoHref("SIMPLE Academy")}>
              {t.cta}
            </ButtonLink>
          }
          image={{
            src: "/assets/images/editorial/academy-session.jpg",
            alt: COPY[locale].academy.imageAlt,
            position: "62% 50%",
          }}
        />

        <Section aria-labelledby="courses-heading">
          <Heading id="courses-heading" className={styles.title}>
            {t.courses}
          </Heading>
          <div className={styles.courses}>
            {ACADEMY_COURSES.map((course) => (
              <Card key={course.id}>
                <div>
                  <Eyebrow>{course.index}</Eyebrow>
                  <Heading as="h3" size="title">
                    {course.title[locale]}
                  </Heading>
                  <p>{course.summary[locale]}</p>
                </div>
                <SpecList
                  items={[
                    { term: t.duration, value: course.duration[locale] },
                    { term: t.price, value: `${priceFormat.format(course.price)} PLN` },
                  ]}
                />
                <ButtonLink
                  variant="dark"
                  href={mailtoHref(`SIMPLE Academy: ${course.title[locale]}`)}
                >
                  {t.ask}
                </ButtonLink>
              </Card>
            ))}
          </div>
        </Section>

        <Section aria-labelledby="practice-heading">
          <div className={styles.split}>
            <div className={styles.photo} data-shape="portrait">
              <Image
                src={educator.image}
                alt={educator.imageAlt[locale]}
                fill
                sizes="(max-width: 900px) 100vw, 50vw"
              />
            </div>
            <div className={styles.content}>
              <Heading id="practice-heading">{t.practice}</Heading>
              <p className={styles.lead}>{t.practiceText}</p>
              <SpecList items={[{ term: t.educator, value: educator.name }]} />
            </div>
          </div>
        </Section>
      </main>

      <SiteFooter />
    </>
  );
}
