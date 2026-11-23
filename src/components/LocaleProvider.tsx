"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { COPY, LOCATIONS, type Locale, type LocationItem } from "@/data/simple";
import { Button, ButtonLink } from "@/components/ui";
import styles from "./site-chrome.module.css";

export interface BookingContextData {
  branchId?: LocationItem["id"];
  barberName?: string;
}

interface LocaleContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  openBooking: (ctx?: BookingContextData) => void;
  closeBooking: () => void;
}

const LocaleContext = createContext<LocaleContextValue | null>(null);

export function useSimpleContext() {
  const ctx = useContext(LocaleContext);
  if (!ctx) {
    throw new Error("useSimpleContext must be used inside LocaleProvider");
  }
  return ctx;
}

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setLocale] = useState<Locale>("pl");
  const [booking, setBooking] = useState<BookingContextData | null>(null);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  useEffect(() => {
    if (!booking) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setBooking(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [booking]);

  const t = COPY[locale];

  return (
    <LocaleContext.Provider
      value={{
        locale,
        setLocale,
        openBooking: (ctx = {}) => setBooking(ctx),
        closeBooking: () => setBooking(null),
      }}
    >
      {children}

      {booking ? (
        <div
          className={styles.modalBackdrop}
          role="dialog"
          aria-modal="true"
          aria-labelledby="booking-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setBooking(null);
          }}
        >
          <div className={styles.modalCard}>
            <div className={styles.modalHeader}>
              <div>
                <p className={styles.modalEyebrow}>SIMPLE · POZNAŃ</p>
                <h2 id="booking-modal-title" className={styles.modalTitle}>
                  {t.booking.title}
                </h2>
              </div>
              <button
                type="button"
                className={styles.modalClose}
                onClick={() => setBooking(null)}
                aria-label={t.booking.close}
              >
                [ {t.booking.close} ]
              </button>
            </div>

            {booking.barberName ? (
              <p className={styles.modalSelected}>
                {t.booking.forBarber} <strong>{booking.barberName}</strong>
              </p>
            ) : null}

            <p className={styles.modalSubtitle}>{t.booking.subtitle}</p>

            <div className={styles.modalBranchList}>
              {LOCATIONS.map((loc) => {
                const isPreferred = booking.branchId === loc.id;
                return (
                  <div
                    key={loc.id}
                    className={styles.modalBranchRow}
                    data-preferred={isPreferred ? "true" : "false"}
                  >
                    <div>
                      <p className={styles.modalBranchName}>
                        <span>{loc.index}</span> · {loc.name[locale]}
                      </p>
                      <p className={styles.modalBranchAddr}>{loc.address}</p>
                      <p className={styles.modalBranchPhone}>
                        {t.booking.callPrefix}{" "}
                        <a href={loc.phoneHref}>{loc.phone}</a>
                      </p>
                    </div>
                    <ButtonLink
                      href={loc.booksyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      size="compact"
                      bracketed
                    >
                      {t.booking.goToBooksy}
                    </ButtonLink>
                  </div>
                );
              })}
            </div>

            <div className={styles.modalFooter}>
              <Button variant="secondary" size="compact" onClick={() => setBooking(null)}>
                {t.booking.close}
              </Button>
            </div>
          </div>
        </div>
      ) : null}
    </LocaleContext.Provider>
  );
}
