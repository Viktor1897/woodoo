"use client";

import Link from "next/link";
import { COPY, SOCIAL_LINKS } from "@/data/simple";
import { Wordmark } from "@/components/ui";
import { useSimpleContext } from "./LocaleProvider";
import styles from "./floating-bar.module.css";

/** Bar fixed to the bottom of the screen on phones and tablets */
export function FloatingBar() {
  const { locale } = useSimpleContext();
  const t = COPY[locale];

  return (
    <nav className={styles.bar} aria-label={t.nav.quickAccess}>
      <Link href="/#locations">[ {t.nav.quickBranches} ]</Link>
      <Link href="/" aria-label={t.nav.home}>
        <Wordmark className={styles.logo} />
      </Link>
      <a href={SOCIAL_LINKS.booksy} target="_blank" rel="noopener noreferrer">
        [ {t.nav.quickBook} ]
      </a>
    </nav>
  );
}
