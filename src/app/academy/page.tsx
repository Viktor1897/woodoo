"use client";

import { ACADEMY_COURSES, ACADEMY_URL, COPY, TEAM, mailtoHref } from "@/data/simple";
import { ButtonLink, Card, Eyebrow, Heading, RuledList, Section, SpecList } from "@/components/ui";
import { useSimpleContext } from "@/components/LocaleProvider";
import { PageHero } from "@/components/PageHero";
import { People } from "@/components/People";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteImage } from "@/components/SiteImage";
import styles from "@/components/subpages.module.css";

const TEXT = {
  pl: {
    lead: "Uczymy barberów przy Katowickiej 55B w\u00a0Poznaniu. Dużo praktyki na modelach i\u00a0grupy do 3 osób.",
    cta: "Przejdź na stronę akademii",
    courses: "Kursy",
    duration: "Czas trwania",
    group: "Grupa",
    price: "Cena",
    ask: "Zapytaj o\u00a0miejsce",
    team: "Kto uczy",
    graduates: "Absolwenci",
    questions: "Pytania",
    answers: [
      {
        figure: "01",
        title: "Czy muszę mieć własne narzędzia?",
        text: "Nie. Narzędzia, kosmetyki, modele i\u00a0materiały są w\u00a0cenie kursu.",
      },
      {
        figure: "02",
        title: "Czy mogę zapłacić w\u00a0ratach?",
        text: "Tak. Szczegóły ustalamy indywidualnie.",
      },
      {
        figure: "03",
        title: "Co dostanę po kursie od zera?",
        text: "Po zdanym egzaminie międzynarodowe świadectwo ukończenia szkolenia.",
      },
      {
        figure: "04",
        title: "Czy mogę potem pracować w\u00a0SIMPLE?",
        text: "Najlepsi absolwenci mają możliwość dołączenia do naszego zespołu.",
      },
    ],
  },
  en: {
    lead: "We train barbers at Katowicka 55B in Poznań. Plenty of practice on live models and groups of up to 3.",
    cta: "Visit the academy website",
    courses: "Courses",
    duration: "Duration",
    group: "Group",
    price: "Price",
    ask: "Ask about a place",
    team: "Your teachers",
    graduates: "Graduates",
    questions: "Questions",
    answers: [
      {
        figure: "01",
        title: "Do I need my own tools?",
        text: "No. Tools, products, models and materials are included in the price.",
      },
      {
        figure: "02",
        title: "Can I pay in instalments?",
        text: "Yes. We agree the details with you individually.",
      },
      {
        figure: "03",
        title: "What do I get after the beginner course?",
        text: "An international certificate of completion once you pass the exam.",
      },
      {
        figure: "04",
        title: "Can I work at SIMPLE afterwards?",
        text: "The best graduates have the opportunity to join our team.",
      },
    ],
  },
};

const GRADUATES = [
  {
    image: "/assets/images/photos/graduate-1.jpg",
    alt: { pl: "Absolwentka z certyfikatem i\u00a0jej nauczyciel", en: "A graduate with her certificate and her teacher" },
  },
  {
    image: "/assets/images/photos/graduate-2.jpg",
    alt: { pl: "Absolwent z certyfikatem i\u00a0jego nauczyciel", en: "A graduate with his certificate and his teacher" },
  },
  {
    image: "/assets/images/photos/graduate-3.jpg",
    alt: { pl: "Dwoje absolwentów z\u00a0certyfikatami przed salonem", en: "Two graduates with certificates outside the barbershop" },
  },
  {
    image: "/assets/images/photos/graduate-4.jpg",
    alt: { pl: "Absolwentki z\u00a0certyfikatami pod szyldem SIMPLE", en: "Graduates with certificates under the SIMPLE sign" },
    position: "50% 100%",
  },
];

export default function AcademyPage() {
  const { locale } = useSimpleContext();
  const t = TEXT[locale];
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
            <ButtonLink
              variant="secondary"
              bracketed
              href={ACADEMY_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              {t.cta}
            </ButtonLink>
          }
          image={{
            src: "/assets/images/photos/academy-class.jpg",
            alt: COPY[locale].academy.imageAlt,
            position: "50% 30%",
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
                    { term: t.group, value: course.group[locale] },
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

        <Section aria-labelledby="team-heading">
          <Heading id="team-heading" className={styles.title}>
            {t.team}
          </Heading>
          <People members={TEAM} locale={locale} />
        </Section>

        <Section tone="muted" aria-labelledby="questions-heading">
          <Heading id="questions-heading" className={styles.title}>
            {t.questions}
          </Heading>
          <RuledList size="compact" items={t.answers} />
        </Section>

        <Section aria-labelledby="graduates-heading">
          <Heading id="graduates-heading" className={styles.title}>
            {t.graduates}
          </Heading>
          <ul className={styles.graduates}>
            {GRADUATES.map((item) => (
              <li key={item.image} className={styles.portrait}>
                <SiteImage
                  src={item.image}
                  alt={item.alt[locale]}
                  fill
                  sizes="(max-width: 900px) 50vw, 25vw"
                  style={{ objectPosition: item.position }}
                />
              </li>
            ))}
          </ul>
        </Section>
      </main>

      <SiteFooter />
    </>
  );
}
