"use client";

import { useState } from "react";
import { COPY, LOCATIONS, type LocationItem } from "@/data/simple";
import { Button, Card, Heading, Section } from "@/components/ui";
import { useSimpleContext } from "./LocaleProvider";
import { SalonDetails } from "./SalonDetails";
import { SalonMap } from "./SalonMap";
import styles from "./salons.module.css";

/** "Swierzawska" must find "Świerzawska". NFD does not split ł, so it is replaced by hand. */
function normalize(text: string) {
  return text
    .toLowerCase()
    .replace(/ł/g, "l")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

export function SalonsSection() {
  const { locale } = useSimpleContext();
  const [view, setView] = useState<"map" | "list">("map");
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState<LocationItem["id"]>("bukowska");
  const t = COPY[locale].branches;

  const found = LOCATIONS.filter((loc) =>
    normalize(`${loc.name} ${loc.district} ${loc.address}`).includes(normalize(query.trim()))
  );
  const active = found.find((loc) => loc.id === selectedId) ?? found[0];

  return (
    <Section id="locations" aria-labelledby="locations-heading">
      <Heading id="locations-heading" className={styles.title}>
        {t.title}
      </Heading>

      <div className={styles.bar}>
        <label className={styles.search}>
          <svg viewBox="0 0 20 20" aria-hidden="true">
            <circle cx="8.5" cy="8.5" r="6" />
            <path d="M13 13l5 5" />
          </svg>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.searchPlaceholder}
            aria-label={t.searchPlaceholder}
          />
        </label>

        <div className={styles.view} role="group" aria-label={t.view}>
          <span>{t.cityLabel}</span>
          <button
            type="button"
            aria-pressed={view === "list"}
            onClick={() => setView("list")}
          >
            <svg viewBox="0 0 20 20" aria-hidden="true">
              <path d="M2 7h16M2 13h11" />
            </svg>
            {t.list}
          </button>
          <button type="button" aria-pressed={view === "map"} onClick={() => setView("map")}>
            <svg viewBox="0 0 20 20" aria-hidden="true">
              <path d="M10 18.5S3.5 12.6 3.5 8a6.5 6.5 0 0 1 13 0c0 4.6-6.5 10.5-6.5 10.5z" />
              <circle cx="10" cy="8" r="2.2" />
            </svg>
            {t.map}
          </button>
        </div>
      </div>

      {!active ? (
        <div className={styles.empty} role="status">
          <p>{t.noResults}</p>
          <Button variant="dark" onClick={() => setQuery("")}>
            {t.showAll}
          </Button>
        </div>
      ) : view === "map" ? (
        <div className={styles.split}>
          <SalonMap
            locale={locale}
            locations={found}
            activeId={active.id}
            onSelect={setSelectedId}
          />
          <div className={styles.panel} data-theme="dark">
            <div className={styles.tabs} role="group" aria-label={t.choose}>
              {found.map((loc) => (
                <button
                  key={loc.id}
                  type="button"
                  aria-pressed={loc.id === active.id}
                  onClick={() => setSelectedId(loc.id)}
                >
                  {loc.name}
                </button>
              ))}
            </div>
            <div className={styles.panelBody}>
              <SalonDetails location={active} locale={locale} />
            </div>
          </div>
        </div>
      ) : (
        <div className={styles.cards}>
          {found.map((loc) => (
            <Card key={loc.id}>
              <SalonDetails location={loc} locale={locale} bookVariant="dark" />
            </Card>
          ))}
        </div>
      )}
    </Section>
  );
}
