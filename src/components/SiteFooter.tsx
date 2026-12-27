"use client";

import Link from "next/link";
import { CONTACT_EMAIL, COPY, SOCIAL_LINKS } from "@/data/simple";
import { Container, Wordmark } from "@/components/ui";
import { FloatingBar } from "./FloatingBar";
import { useSimpleContext } from "./LocaleProvider";
import styles from "./site-footer.module.css";

export function SiteFooter() {
  const { locale } = useSimpleContext();
  const t = COPY[locale];

  return (
    <>
      <footer className={styles.footer}>
        <Container className={styles.inner}>
          <div className={styles.columns}>
            <div className={styles.column}>
              <p className={styles.title}>{t.footer.contact}</p>
              <a href={`mailto:${CONTACT_EMAIL}`} className={styles.email}>
                {CONTACT_EMAIL}
              </a>
              <p>{t.footer.hours}</p>
            </div>
            <div className={styles.column}>
              <p className={styles.title}>SIMPLE</p>
              <Link href="/certificate">{t.nav.certificates}</Link>
              <Link href="/academy">{t.nav.academy}</Link>
              <Link href="/vacancies">{t.nav.vacancies}</Link>
              <Link href="/about">{t.nav.about}</Link>
            </div>
            <div className={styles.column}>
              <p className={styles.title}>{t.footer.follow}</p>
              <a href={SOCIAL_LINKS.instagram} target="_blank" rel="noopener noreferrer">
                instagram
              </a>
              <a href={SOCIAL_LINKS.facebook} target="_blank" rel="noopener noreferrer">
                facebook
              </a>
              <a href={SOCIAL_LINKS.booksy} target="_blank" rel="noopener noreferrer">
                booksy
              </a>
            </div>
          </div>

          <Wordmark className={styles.wordmark} aria-hidden="true" />

          <div className={styles.legal}>
            <Link href="/about">{t.footer.terms}</Link>
            <Link href="/about">{t.footer.privacy}</Link>
          </div>
        </Container>
      </footer>
      <FloatingBar />
    </>
  );
}
