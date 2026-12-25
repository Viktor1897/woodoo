"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { COPY, LOCATIONS, SOCIAL_LINKS } from "@/data/simple";
import { Button } from "@/components/ui";
import { useSimpleContext } from "./LocaleProvider";
import styles from "./site-chrome.module.css";

const BRANCH_COLORS: Record<string, string> = {
  bukowska: "#F95D09",
  marcelin: "#141414",
  katowicka: "#674E47",
};

export function SiteHeader() {
  const pathname = usePathname();
  const { locale, setLocale, openBooking } = useSimpleContext();
  const [scrolled, setScrolled] = useState(false);
  const [branchesOpen, setBranchesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [query, setQuery] = useState("");
  const t = COPY[locale];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!branchesOpen && !mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setBranchesOpen(false);
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [branchesOpen, mobileOpen]);

  const filteredBranches = LOCATIONS.filter((loc) => {
    const hay = `${loc.name[locale]} ${loc.district} ${loc.address}`.toLowerCase();
    return hay.includes(query.trim().toLowerCase());
  });

  const isLightHeader = scrolled || branchesOpen || mobileOpen || pathname !== "/";

  return (
    <>
      <header
        className={styles.header}
        data-scrolled={isLightHeader ? "true" : "false"}
      >
        <div className={styles.headerInner}>
          <nav className={styles.navLeft} aria-label="Primary navigation">
            <button
              type="button"
              className={styles.navTrigger}
              data-active={branchesOpen ? "true" : "false"}
              aria-expanded={branchesOpen}
              onClick={() => {
                setMobileOpen(false);
                setBranchesOpen((prev) => !prev);
              }}
            >
              {t.nav.branches}
            </button>
            <Link
              href="/certificate"
              className={styles.navLink}
              data-active={pathname === "/certificate" ? "true" : "false"}
            >
              {t.nav.certificates}
            </Link>
            <Link
              href="/franchise"
              className={styles.navLink}
              data-active={pathname === "/franchise" ? "true" : "false"}
            >
              {t.nav.franchise}
            </Link>
          </nav>

          <Link href="/" className={styles.wordmark} aria-label="SIMPLE Barbershop">
            <span className={styles.wordmarkMain}>SIMPLE.</span>
            <span className={styles.wordmarkSub}>POZNAŃ</span>
          </Link>

          <div className={styles.headerRight}>
            <nav className={styles.navRight} aria-label="Secondary navigation">
              <Link
                href="/academy"
                className={styles.navLink}
                data-active={pathname === "/academy" ? "true" : "false"}
              >
                {t.nav.academy}
              </Link>
              <Link
                href="/vacancies"
                className={styles.navLink}
                data-active={pathname?.startsWith("/vacancies") ? "true" : "false"}
              >
                {t.nav.vacancies}
              </Link>
              <Link
                href="/about"
                className={styles.navLink}
                data-active={pathname === "/about" ? "true" : "false"}
              >
                {t.nav.about}
              </Link>
            </nav>

            <div className={styles.langSwitch} role="group" aria-label="Language switcher">
              <button
                type="button"
                className={styles.langBtn}
                data-active={locale === "pl" ? "true" : "false"}
                onClick={() => setLocale("pl")}
                aria-pressed={locale === "pl"}
              >
                PL
              </button>
              <span className={styles.langDivider} aria-hidden="true">
                /
              </span>
              <button
                type="button"
                className={styles.langBtn}
                data-active={locale === "en" ? "true" : "false"}
                onClick={() => setLocale("en")}
                aria-pressed={locale === "en"}
              >
                EN
              </button>
            </div>

            <button
              type="button"
              className={styles.menuToggle}
              onClick={() => {
                setBranchesOpen(false);
                setMobileOpen((prev) => !prev);
              }}
              aria-expanded={mobileOpen}
              aria-controls="mobile-drawer"
            >
              [ {mobileOpen ? t.nav.menuClose : t.nav.menuOpen} ]
            </button>
          </div>
        </div>
      </header>

      {/* Betone-style Full-Screen Branches Overlay */}
      {branchesOpen ? (
        <div
          className={styles.branchesOverlay}
          role="dialog"
          aria-label={t.nav.branches}
        >
          <div className={styles.branchesOverlayInner}>
            <div className={styles.branchesOverlayLeft}>
              <div className={styles.branchesSearchWrap}>
                <input
                  type="search"
                  className={styles.branchesSearch}
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={t.branches.searchPlaceholder}
                  aria-label={t.branches.searchPlaceholder}
                />
              </div>

              <div className={styles.branchesList}>
                {filteredBranches.length === 0 ? (
                  <p role="status">{t.branches.noResults}</p>
                ) : null}
                {filteredBranches.map((loc) => (
                  <Link
                    key={loc.id}
                    href={`/locations/${loc.id}`}
                    className={styles.branchesListItem}
                    onClick={() => setBranchesOpen(false)}
                  >
                    <span
                      className={styles.branchDot}
                      style={{ backgroundColor: BRANCH_COLORS[loc.id] ?? "#F95D09" }}
                      aria-hidden="true"
                    />
                    <span className={styles.branchListText}>
                      <strong>{loc.name[locale]}</strong>
                      <span>{loc.address}</span>
                    </span>
                  </Link>
                ))}
              </div>
            </div>

            <div className={styles.branchesOverlayRight}>
              <div className={styles.branchesOverlayHeader}>
                <p className={styles.branchesCityTitle}>{t.branches.cityLabel}</p>
                <Button
                  size="compact"
                  bracketed
                  onClick={() => {
                    setBranchesOpen(false);
                    openBooking();
                  }}
                >
                  {t.nav.bookOnline}
                </Button>
              </div>

              <div className={styles.districtCollage}>
                {LOCATIONS.map((loc) => (
                  <Link
                    key={loc.id}
                    href={`/locations/${loc.id}`}
                    className={styles.districtCard}
                    onClick={() => setBranchesOpen(false)}
                  >
                    <Image
                      src={loc.heroImage}
                      alt={loc.name[locale]}
                      fill
                      sizes="(max-width: 900px) 100vw, 24vw"
                      className={styles.districtCardImg}
                    />
                    <span className={styles.districtCardScrim} aria-hidden="true" />
                    <span className={styles.districtCardLabel}>
                      <small>{loc.index}</small>
                      <strong>{loc.district}</strong>
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      ) : null}

      {/* Mobile Full-Screen Drawer */}
      {mobileOpen ? (
        <div id="mobile-drawer" className={styles.mobileDrawer}>
          <nav
            className={styles.mobileNav}
            aria-label="Mobile navigation"
            onClick={(e) => {
              if ((e.target as HTMLElement).closest("a")) {
                setMobileOpen(false);
              }
            }}
          >
            <Link href="/" className={styles.mobileNavLink}>
              home
            </Link>
            <Link href="/#locations" className={styles.mobileNavLink}>
              {t.nav.branches} (01–03)
            </Link>
            <Link href="/certificate" className={styles.mobileNavLink}>
              {t.nav.certificates}
            </Link>
            <Link href="/franchise" className={styles.mobileNavLink}>
              {t.nav.franchise}
            </Link>
            <Link href="/academy" className={styles.mobileNavLink}>
              {t.nav.academy}
            </Link>
            <Link href="/vacancies" className={styles.mobileNavLink}>
              {t.nav.vacancies}
            </Link>
            <Link href="/about" className={styles.mobileNavLink}>
              {t.nav.about}
            </Link>
          </nav>

          <div className={styles.mobileDrawerFoot}>
            <Button
              bracketed
              onClick={() => {
                setMobileOpen(false);
                openBooking();
              }}
            >
              {t.nav.bookOnline}
            </Button>
            <p className={styles.mobileHours}>{t.footer.hours}</p>
            <div className={styles.mobileSocials}>
              <a href={SOCIAL_LINKS.instagram} target="_blank" rel="noopener noreferrer">
                instagram
              </a>
              <a href={SOCIAL_LINKS.booksy} target="_blank" rel="noopener noreferrer">
                booksy
              </a>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
