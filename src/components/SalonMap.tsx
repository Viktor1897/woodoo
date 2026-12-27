import { COPY, type Locale, type LocationItem } from "@/data/simple";
import { SiteImage } from "./SiteImage";
import styles from "./salons.module.css";

/* Positions are in percent of poznan-map.svg. "room" is how wide the map must be to fit the label. */
const DISTRICTS = [
  { name: "Jeżyce", x: 45.2, y: 40, room: "medium" },
  { name: "Grunwald", x: 31, y: 57.7, room: "medium" },
  { name: "Stare Miasto", x: 64.6, y: 49.4, room: "medium" },
  { name: "Wilda", x: 52.8, y: 59.8, room: "any" },
  { name: "Rataje", x: 74.6, y: 65.3, room: "wide" },
  { name: "Winogrady", x: 60, y: 32.5, room: "any" },
  { name: "Malta", x: 86, y: 47, room: "medium" },
];

type SalonMapProps = {
  locale: Locale;
  locations: LocationItem[];
  activeId: LocationItem["id"];
  /** Without it the pins are plain markers */
  onSelect?: (id: LocationItem["id"]) => void;
};

export function SalonMap({ locale, locations, activeId, onSelect }: SalonMapProps) {
  const t = COPY[locale].branches;

  return (
    <div className={styles.map} role="group" aria-label={t.mapLabel}>
      <div className={styles.mapInner}>
        <SiteImage src="/assets/images/poznan-map.svg" alt="" fill sizes="60vw" />
        {DISTRICTS.map((district) => (
          <span
            key={district.name}
            className={styles.district}
            data-room={district.room}
            style={{ left: `${district.x}%`, top: `${district.y}%` }}
          >
            {district.name}
          </span>
        ))}
        {locations.map((loc) => {
          const pin = {
            className: styles.pin,
            "data-label": loc.mapCoord.label,
            "data-active": loc.id === activeId ? "true" : "false",
            style: { left: `${loc.mapCoord.x}%`, top: `${loc.mapCoord.y}%` },
          };
          const content = (
            <>
              <span className={styles.pinIndex} aria-hidden="true">
                {loc.index}
              </span>
              <span className={styles.pinName}>{loc.name}</span>
            </>
          );
          return onSelect ? (
            <button
              key={loc.id}
              {...pin}
              type="button"
              aria-pressed={loc.id === activeId}
              onClick={() => onSelect(loc.id)}
            >
              {content}
            </button>
          ) : (
            <span key={loc.id} {...pin}>
              {content}
            </span>
          );
        })}
      </div>
      {onSelect ? <span className={styles.hint}>{t.mapHint}</span> : null}
      <a
        className={styles.attribution}
        href="https://www.openstreetmap.org/copyright"
        target="_blank"
        rel="noopener noreferrer"
      >
        © OpenStreetMap
      </a>
    </div>
  );
}
