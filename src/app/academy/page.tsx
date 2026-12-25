"use client";

import Image from "next/image";
import { ACADEMY_COURSES, BARBERS, mailtoHref } from "@/data/simple";
import { ButtonLink, Heading } from "@/components/ui";
import { useSimpleContext } from "@/components/LocaleProvider";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import styles from "@/components/subpages.module.css";

export default function AcademyPage() {
  const { locale } = useSimpleContext();
  const isPl = locale === "pl";
  const leadMentor = BARBERS[0];

  return (
    <div className={styles.page}>
      <SiteHeader />

      <main>
        <section className={styles.photoHero}>
          <Image
            src="/assets/images/editorial/academy-session.jpg"
            alt="SIMPLE Academy Poznań"
            fill
            priority
            sizes="100vw"
            className={styles.photoHeroImg}
          />
          <div className={styles.photoHeroScrim} aria-hidden="true" />
          <div className={styles.photoHeroInner}>
            <div>
              <p className={styles.eyebrow}>KATOWICKA 55B · POZNAŃ</p>
              <Heading as="h1" size="display">
                SIMPLE ACADEMY
              </Heading>
            </div>
            <ButtonLink bracketed href={mailtoHref("SIMPLE Academy")}>
              {isPl ? "Zapisz się na kurs" : "Apply for training"}
            </ButtonLink>
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.container}>
            <Heading className={styles.sectionTitleCenter}>
              {isPl ? "PROGRAMY SZKOLENIOWE" : "TRAINING PROGRAMS"}
            </Heading>
            <div className={styles.grid3}>
              {ACADEMY_COURSES.map((course) => (
                <article key={course.id} className={styles.card}>
                  <span className={styles.cardIndex}>
                    {course.index} · {course.duration[locale]}
                  </span>
                  <h2 className={styles.cardTitle}>{course.title[locale]}</h2>
                  <p className={styles.cardText}>{course.summary[locale]}</p>
                  <p style={{ margin: "0.5rem 0 0", fontFamily: "var(--font-number)", fontWeight: 700 }}>
                    {course.price}
                  </p>
                  <ButtonLink
                    size="compact"
                    bracketed
                    href={mailtoHref(`SIMPLE Academy: ${course.title[locale]}`)}
                  >
                    {isPl ? "Zapytaj o miejsce" : "Ask about a seat"}
                  </ButtonLink>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className={styles.sectionDark}>
          <div className={styles.container}>
            <div className={styles.grid2} style={{ alignItems: "center" }}>
              <div className={styles.portraitCard}>
                <Image
                  src={leadMentor.image}
                  alt={leadMentor.imageAlt[locale]}
                  fill
                  sizes="(max-width: 900px) 100vw, 40vw"
                  className={styles.portraitImg}
                />
                <div className={styles.portraitOverlay}>
                  <span className={styles.cardIndex}>{leadMentor.tier}</span>
                  <h3 className={styles.cardTitle}>{leadMentor.name}</h3>
                </div>
              </div>
              <div>
                <p className={styles.eyebrow}>{isPl ? "GŁÓWNY EDUKATOR" : "LEAD EDUCATOR"}</p>
                <Heading as="h2">
                  {isPl ? "PRAKTYKA NA ŻYWYCH MODELACH" : "HANDS-ON LIVE MODEL PRACTICE"}
                </Heading>
                <p className={styles.lead} style={{ color: "rgba(255,255,255,0.78)", marginInline: 0 }}>
                  {isPl
                    ? "80% czasu spędzasz przy fotelu. Najlepsi absolwenci otrzymują gwarancję stażu i pracy w salonach SIMPLE w Poznaniu."
                    : "80% of your hours are spent behind the chair. Top graduates receive guaranteed placement across SIMPLE studios in Poznań."}
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
