"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { COPY } from "@/data/simple";
import { Button, Wordmark } from "@/components/ui";
import { useSimpleContext } from "./LocaleProvider";
import { ModalDialog } from "./ModalDialog";
import styles from "./site-header.module.css";

type SiteHeaderProps = {
  /** The look at the top of the page: overlay lies on the first photo, the others are solid */
  tone?: "overlay" | "dark" | "academy";
};

export function SiteHeader({ tone = "dark" }: SiteHeaderProps) {
  const { locale, setLocale, openBooking } = useSimpleContext();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const t = COPY[locale];
  const otherLocale = locale === "pl" ? "en" : "pl";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const theme = tone === "academy" ? "academy" : "dark";

  const primary = [
    { href: "/#locations", label: t.nav.branches },
    { href: "/#services", label: t.nav.services },
    { href: "/certificate", label: t.nav.certificates },
  ];
  const secondary = [
    { href: "/academy", label: t.nav.academy },
    { href: "/vacancies", label: t.nav.vacancies },
    { href: "/about", label: t.nav.about },
  ];

  return (
    <header
      className={styles.header}
      data-tone={tone}
      data-theme={tone === "overlay" ? undefined : theme}
    >
      <div
        className={styles.strip}
        data-scrolled={scrolled ? "true" : "false"}
        data-theme={scrolled ? undefined : theme}
      >
        <div className={styles.inner}>
          <nav className={styles.nav} aria-label={t.nav.primary}>
            {primary.map((item) => (
              <Link key={item.href} href={item.href}>
                {item.label}
              </Link>
            ))}
          </nav>

          <Link href="/" className={styles.logo} aria-label={t.nav.home}>
            <Wordmark />
          </Link>

          <div className={styles.navEnd}>
            <nav className={styles.nav} aria-label={t.nav.secondary}>
              {secondary.map((item) => (
                <Link key={item.href} href={item.href}>
                  {item.label}
                </Link>
              ))}
            </nav>
            <button
              type="button"
              className={styles.textButton}
              lang={otherLocale}
              aria-label={t.nav.switchLocale}
              onClick={() => setLocale(otherLocale)}
            >
              {otherLocale.toUpperCase()}
            </button>
          </div>

          <button
            type="button"
            className={styles.menuToggle}
            aria-haspopup="dialog"
            onClick={() => setMenuOpen(true)}
          >
            [ {t.nav.menuOpen} ]
          </button>
        </div>
      </div>

      {menuOpen ? (
        <ModalDialog
          className={styles.menu}
          data-theme="dark"
          aria-label={t.nav.primary}
          onDismiss={() => setMenuOpen(false)}
        >
          <div className={styles.menuTop}>
            <Wordmark />
            <button
              type="button"
              className={styles.textButton}
              onClick={() => setMenuOpen(false)}
            >
              [ {t.nav.menuClose} ]
            </button>
          </div>

          <nav className={styles.menuNav} aria-label={t.nav.primary}>
            {[...primary, ...secondary].map((item) => (
              <Link key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>
                {item.label}
              </Link>
            ))}
          </nav>

          <div className={styles.menuFoot}>
            <div className={styles.menuMeta}>
              <span>{t.footer.hours}</span>
              <span className={styles.menuLocales}>
                {(["pl", "en"] as const).map((item) => (
                  <button
                    key={item}
                    type="button"
                    className={styles.textButton}
                    lang={item}
                    aria-pressed={locale === item}
                    onClick={() => setLocale(item)}
                  >
                    {item.toUpperCase()}
                  </button>
                ))}
              </span>
            </div>
            <Button
              bracketed
              onClick={() => {
                setMenuOpen(false);
                openBooking();
              }}
            >
              {t.book}
            </Button>
          </div>
        </ModalDialog>
      ) : null}
    </header>
  );
}
