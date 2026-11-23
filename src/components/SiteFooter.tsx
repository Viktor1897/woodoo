"use client";

import Link from "next/link";
import { COPY } from "@/data/simple";
import { useSimpleContext } from "./LocaleProvider";
import styles from "./site-chrome.module.css";

export function SiteFooter() {
  const { locale, openBooking } = useSimpleContext();
  const t = COPY[locale];

  return (
    <footer className={styles.footer}>
      {/* Top spread of 4 uppercase 22px bracketed links */}
      <div className={styles.footerTopBar}>
        <Link href="/franchise" className={styles.footerTopLink}>
          [ {t.footer.topFranchise} ]
        </Link>
        <Link href="/certificate" className={styles.footerTopLink}>
          [ {t.footer.topCertificates} ]
        </Link>
        <button
          type="button"
          className={styles.footerTopBtn}
          onClick={() => openBooking()}
        >
          [ {t.footer.topFeedback} ]
        </button>
        <Link href="/vacancies" className={styles.footerTopLink}>
          [ {t.footer.topVacancies} ]
        </Link>
      </div>

      {/* Bottom 2-column row */}
      <div className={styles.footerBottom}>
        <div className={styles.footerBrandCol}>
          <Link href="/" className={styles.footerLogo}>
            SIMPLE.
          </Link>
          <p className={styles.footerHours}>{t.footer.hours}</p>
        </div>

        <div className={styles.footerLinksCol}>
          <div className={styles.footerRow}>
            <button
              type="button"
              className={styles.footerFeedbackLink}
              onClick={() => openBooking()}
            >
              <span>[ {t.footer.writeOwner} ]</span>
              <span className={styles.qBadge} aria-hidden="true">
                ?
              </span>
            </button>
            <button
              type="button"
              className={styles.footerFeedbackLink}
              onClick={() => openBooking()}
            >
              <span>[ {t.footer.qualityControl} ]</span>
              <span className={styles.qBadge} aria-hidden="true">
                ?
              </span>
            </button>
          </div>

          <div className={styles.footerRow}>
            <Link href="/certificate" className={styles.footerMainLink}>
              {t.nav.certificates}
            </Link>
            <Link href="/franchise" className={styles.footerMainLink}>
              {t.nav.franchise}
            </Link>
            <Link href="/academy" className={styles.footerMainLink}>
              {t.nav.academy}
            </Link>
            <Link href="/vacancies" className={styles.footerMainLink}>
              {t.nav.vacancies}
            </Link>
            <Link href="/about" className={styles.footerMainLink}>
              {t.nav.about}
            </Link>
          </div>

          <div className={styles.footerRow}>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.footerSocialLink}
            >
              instagram
            </a>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.footerSocialLink}
            >
              facebook
            </a>
            <a
              href="https://booksy.com/pl-pl/"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.footerSocialLink}
            >
              booksy
            </a>
          </div>

          <div className={styles.footerRow}>
            <Link href="/about" className={styles.footerLegalLink}>
              {t.footer.offer}
            </Link>
            <Link href="/about" className={styles.footerLegalLink}>
              {t.footer.privacy}
            </Link>
            <span className={styles.footerLegalLink}>{t.footer.credit}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
