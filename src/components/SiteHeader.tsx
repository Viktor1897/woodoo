"use client";

import { useEffect, useState } from "react";
import { ACADEMY_URL, COPY, SOCIAL_LINKS } from "@/data/simple";
import { ButtonLink, Wordmark } from "@/components/ui";
import { useSimpleContext } from "./LocaleProvider";
import { ModalDialog } from "./ModalDialog";
import { NavigationLink } from "./NavigationLink";
import styles from "./site-header.module.css";

type NavItem = { href: string; label: string; external?: boolean };

function NavLink({ item, onClick }: { item: NavItem; onClick?: () => void }) {
  return item.external ? (
    <a href={item.href} target="_blank" rel="noopener noreferrer" onClick={onClick}>
      {item.label}
    </a>
  ) : (
    <NavigationLink href={item.href} onClick={onClick}>
      {item.label}
    </NavigationLink>
  );
}

type SiteHeaderProps = {
  /** The look at the top of the page: overlay lies on the first photo, dark is solid */
  tone?: "overlay" | "dark";
};

export function SiteHeader({ tone = "dark" }: SiteHeaderProps) {
  const { locale, setLocale } = useSimpleContext();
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

  const primary: NavItem[] = [
    { href: "/#locations", label: t.nav.branches },
    { href: "/#services", label: t.nav.services },
    { href: "/certificate", label: t.nav.certificates },
  ];
  const secondary: NavItem[] = [
    { href: ACADEMY_URL, label: t.nav.academy, external: true },
    { href: "/vacancies", label: t.nav.vacancies },
    { href: "/about", label: t.nav.about },
  ];

  return (
    <header
      className={styles.header}
      data-tone={tone}
      data-theme={tone === "overlay" ? undefined : "dark"}
    >
      <div
        className={styles.strip}
        data-scrolled={scrolled ? "true" : "false"}
        data-theme={scrolled ? undefined : "dark"}
      >
        <div className={styles.inner}>
          <nav className={styles.nav} aria-label={t.nav.primary}>
            {primary.map((item) => (
              <NavLink key={item.href} item={item} />
            ))}
          </nav>

          <NavigationLink href="/" className={styles.logo} aria-label={t.nav.home}>
            <Wordmark />
          </NavigationLink>

          <div className={styles.navEnd}>
            <nav className={styles.nav} aria-label={t.nav.secondary}>
              {secondary.map((item) => (
                <NavLink key={item.href} item={item} />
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
              <NavLink key={item.href} item={item} onClick={() => setMenuOpen(false)} />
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
            <ButtonLink
              bracketed
              href={SOCIAL_LINKS.booksy}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
            >
              {t.book}
            </ButtonLink>
          </div>
        </ModalDialog>
      ) : null}
    </header>
  );
}
