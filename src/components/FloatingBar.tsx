"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { COPY } from "@/data/simple";
import { Wordmark } from "@/components/ui";
import { useSimpleContext } from "./LocaleProvider";
import styles from "./floating-bar.module.css";

/**
 * Phone-only bar. It appears once the first screen's main action
 * (the element with data-hero-action) has scrolled out of view.
 */
export function FloatingBar() {
  const { locale, openBooking } = useSimpleContext();
  const [visible, setVisible] = useState(false);
  const t = COPY[locale];

  useEffect(() => {
    const action = document.querySelector("[data-hero-action]");
    if (!action) return;
    const observer = new IntersectionObserver(
      (entries) => setVisible(entries[entries.length - 1].intersectionRatio < 0.5),
      { threshold: [0, 0.5, 1] }
    );
    observer.observe(action);
    return () => observer.disconnect();
  }, []);

  return (
    <nav
      className={styles.bar}
      data-visible={visible ? "true" : "false"}
      aria-label={t.nav.quickAccess}
    >
      <Link href="/#locations">[ {t.nav.quickBranches} ]</Link>
      <Link href="/" aria-label={t.nav.home}>
        <Wordmark className={styles.logo} />
      </Link>
      <button type="button" onClick={openBooking}>
        [ {t.nav.quickBook} ]
      </button>
    </nav>
  );
}
