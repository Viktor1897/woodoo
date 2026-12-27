"use client";

import { mailtoHref, type VacancyRole } from "@/data/simple";
import { ButtonLink, Heading, RuledList, Section } from "@/components/ui";
import { useSimpleContext } from "@/components/LocaleProvider";
import { PageHero } from "@/components/PageHero";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import styles from "@/components/subpages.module.css";

const TEXT = {
  pl: { cta: "Aplikuj", benefits: "Co oferujemy", requirements: "Kogo szukamy" },
  en: { cta: "Apply", benefits: "What we offer", requirements: "Who we are looking for" },
};

const numbered = (titles: string[]) =>
  titles.map((title, i) => ({ figure: String(i + 1).padStart(2, "0"), title }));

export function VacancyClient({ role }: { role: VacancyRole }) {
  const { locale } = useSimpleContext();
  const t = TEXT[locale];

  return (
    <>
      <SiteHeader />

      <main>
        <PageHero
          title={role.title[locale]}
          text={
            <>
              <p>{role.pay[locale]}.</p>
              <p>{role.summary[locale]}</p>
            </>
          }
          action={
            <ButtonLink
              variant="secondary"
              bracketed
              href={mailtoHref(`CV: ${role.title[locale]}`)}
            >
              {t.cta}
            </ButtonLink>
          }
          image={{
            src: role.image,
            alt: role.imageAlt[locale],
            position: role.imagePosition,
          }}
        />

        <Section aria-labelledby="benefits-heading">
          <Heading id="benefits-heading" className={styles.title}>
            {t.benefits}
          </Heading>
          <RuledList size="compact" items={numbered(role.benefits[locale])} />
        </Section>

        <Section tone="muted" aria-labelledby="requirements-heading">
          <Heading id="requirements-heading" className={styles.title}>
            {t.requirements}
          </Heading>
          <RuledList size="compact" items={numbered(role.requirements[locale])} />
        </Section>
      </main>

      <SiteFooter />
    </>
  );
}
