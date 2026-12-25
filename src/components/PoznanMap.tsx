"use client";

import { LOCATIONS, type Locale, type LocationItem } from "@/data/simple";
import { Button, ButtonLink } from "@/components/ui";
import styles from "./simple-experience.module.css";

interface PoznanMapProps {
  locale: Locale;
  locations?: LocationItem[];
  activeId: LocationItem["id"];
  onSelect: (id: LocationItem["id"]) => void;
  onBook: (locationId: LocationItem["id"]) => void;
  hint: string;
  riverLabel: string;
  bookLabel: string;
  directionsLabel: string;
}

export function PoznanMap({
  locale,
  locations = LOCATIONS,
  activeId,
  onSelect,
  onBook,
  hint,
  riverLabel,
  bookLabel,
  directionsLabel,
}: PoznanMapProps) {
  const activeLocation = locations.find((loc) => loc.id === activeId) ?? locations[0];

  return (
    <div className={styles.mapShell}>
      <div className={styles.mapCanvas}>
        <div className={styles.mapHeaderBar}>
          <span>POZNAŃ · 52°24&apos;N 16°55&apos;E</span>
          <span>{hint}</span>
        </div>

        <svg
          viewBox="0 0 100 72"
          className={styles.mapSvg}
          role="group"
          aria-label={
            locale === "pl"
              ? "Schematyczna mapa trzech lokalizacji SIMPLE w Poznaniu"
              : "Architectural map of three SIMPLE locations in Poznań"
          }
        >
          {/* Subtle architectural coordinate grid */}
          <g stroke="currentColor" strokeOpacity="0.12" strokeWidth="0.18">
            <line x1="0" y1="18" x2="100" y2="18" />
            <line x1="0" y1="36" x2="100" y2="36" />
            <line x1="0" y1="54" x2="100" y2="54" />
            <line x1="20" y1="0" x2="20" y2="72" />
            <line x1="40" y1="0" x2="40" y2="72" />
            <line x1="60" y1="0" x2="60" y2="72" />
            <line x1="80" y1="0" x2="80" y2="72" />
          </g>

          {/* Major arterial corridors */}
          <g stroke="currentColor" strokeOpacity="0.28" strokeWidth="0.35" fill="none">
            {/* Bukowska corridor */}
            <path d="M 4 42 L 46 46 L 56 44 L 94 49" />
            {/* Grunwaldzka / Marcelin corridor */}
            <path d="M 6 60 L 28 53 L 49 48" />
            {/* Rataje / Katowicka corridor */}
            <path d="M 55 46 L 68 53 L 88 60" />
            {/* North-south artery */}
            <path d="M 47 6 L 49 46 L 52 68" />
          </g>

          {/* Warta River geometry */}
          <path
            d="M 59 0 C 57 18, 63 29, 60 44 C 58 55, 62 63, 60 72"
            fill="none"
            stroke="#141414"
            strokeOpacity="0.22"
            strokeWidth="2.6"
          />
          <text
            x="62.5"
            y="14"
            fontSize="2.2"
            letterSpacing="0.35"
            fill="#141414"
            fillOpacity="0.55"
            fontWeight="600"
          >
            {riverLabel}
          </text>

          {/* District reference labels */}
          <text x="15" y="64" fontSize="2" letterSpacing="0.25" fill="currentColor" fillOpacity="0.45">
            MARCELIN
          </text>
          <text x="29" y="34" fontSize="2" letterSpacing="0.25" fill="currentColor" fillOpacity="0.45">
            JEŻYCE / GRUNWALD
          </text>
          <text x="70" y="45" fontSize="2" letterSpacing="0.25" fill="currentColor" fillOpacity="0.45">
            RATAJE / MALTA
          </text>

          {/* Interactive location pins */}
          {locations.map((loc) => {
            const isActive = loc.id === activeLocation.id;
            return (
              <g
                key={loc.id}
                transform={`translate(${loc.mapCoord.x}, ${loc.mapCoord.y})`}
                className={styles.mapPinGroup}
                onClick={() => onSelect(loc.id)}
                role="button"
                tabIndex={0}
                aria-label={`${loc.index} ${loc.name[locale]}`}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    onSelect(loc.id);
                  }
                }}
              >
                {isActive ? (
                  <circle
                    cx="0"
                    cy="0"
                    r="5.2"
                    fill="none"
                    stroke="#F95D09"
                    strokeWidth="0.45"
                  />
                ) : null}
                <circle
                  cx="0"
                  cy="0"
                  r="3.6"
                  fill={isActive ? "#F95D09" : "#141414"}
                />
                <text
                  x="0"
                  y="1.05"
                  textAnchor="middle"
                  fontSize="2.6"
                  fontWeight="700"
                  fill="#FFFFFF"
                >
                  {loc.index}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <aside className={styles.mapPanel} aria-live="polite">
        <div className={styles.mapBranchSwitcher}>
          {locations.map((loc) => (
            <button
              key={loc.id}
              type="button"
              onClick={() => onSelect(loc.id)}
              className={styles.mapBranchTab}
              data-active={loc.id === activeLocation.id ? "true" : "false"}
            >
              <span>{loc.index}</span>
              <span>{loc.id === "katowicka" ? "Katowicka" : loc.name[locale]}</span>
            </button>
          ))}
        </div>

        <div className={styles.mapPanelBody}>
          <p className={styles.microMeta}>
            {activeLocation.index} / {activeLocation.district}
          </p>
          <h3 className={styles.mapPanelTitle}>{activeLocation.name[locale]}</h3>
          <p className={styles.mapPanelAddress}>{activeLocation.address}</p>
          <p className={styles.mapPanelNote}>{activeLocation.note[locale]}</p>

          <dl className={styles.mapSpecs}>
            <div>
              <dt>{locale === "pl" ? "Telefon" : "Phone"}</dt>
              <dd>
                <a href={activeLocation.phoneHref} className={styles.inlineLink}>
                  {activeLocation.phone}
                </a>
              </dd>
            </div>
            <div>
              <dt>{locale === "pl" ? "Godziny" : "Hours"}</dt>
              <dd>{activeLocation.hours[locale]}</dd>
            </div>
            <div>
              <dt>{locale === "pl" ? "Ocena" : "Rating"}</dt>
              <dd>
                {activeLocation.rating} · {activeLocation.reviewsCount[locale]}
              </dd>
            </div>
          </dl>

          <div className={styles.mapPanelActions}>
            <Button size="compact" bracketed onClick={() => onBook(activeLocation.id)}>
              {bookLabel}
            </Button>
            <ButtonLink
              href={`/locations/${activeLocation.id}`}
              size="compact"
              variant="secondary"
            >
              {locale === "pl" ? "Strona salonu" : "Studio page"}
            </ButtonLink>
            <ButtonLink
              href={activeLocation.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              size="compact"
              variant="ghost"
            >
              {directionsLabel}
            </ButtonLink>
          </div>
        </div>
      </aside>
    </div>
  );
}
