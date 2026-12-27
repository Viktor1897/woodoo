"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import type { Locale } from "@/data/simple";
import { BookingDialog } from "./BookingDialog";

interface LocaleContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  openBooking: () => void;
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
  const [bookingOpen, setBookingOpen] = useState(false);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  return (
    <LocaleContext.Provider
      value={{
        locale,
        setLocale,
        openBooking: () => setBookingOpen(true),
      }}
    >
      {children}

      {bookingOpen ? (
        <BookingDialog locale={locale} onClose={() => setBookingOpen(false)} />
      ) : null}
    </LocaleContext.Provider>
  );
}
