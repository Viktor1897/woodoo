import { COPY, LOCATIONS, type Locale } from "@/data/simple";
import { Heading } from "@/components/ui";
import { ModalDialog } from "./ModalDialog";
import styles from "./booking-dialog.module.css";

export function BookingDialog({ locale, onClose }: { locale: Locale; onClose: () => void }) {
  const t = COPY[locale].booking;

  return (
    <ModalDialog
      className={styles.backdrop}
      aria-labelledby="booking-title"
      onDismiss={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className={styles.panel}>
        <div className={styles.top}>
          <Heading id="booking-title" className={styles.title}>
            {t.title}
          </Heading>
          <button type="button" className={styles.close} onClick={onClose}>
            [ {t.close} ]
          </button>
        </div>
        <p className={styles.subtitle}>{t.subtitle}</p>

        <ul className={styles.list}>
          {LOCATIONS.map((loc) => (
            <li key={loc.id}>
              <a
                href={loc.booksyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.row}
              >
                <span className={styles.name}>{loc.name}</span>
                <span className={styles.target}>[ Booksy ]</span>
                <span className={styles.note}>
                  {loc.address.split(",")[0]}. {loc.note[locale]}
                </span>
              </a>
            </li>
          ))}
        </ul>

        <div className={styles.phones}>
          <p>{t.call}</p>
          {LOCATIONS.map((loc) => (
            <a key={loc.id} href={loc.phoneHref}>
              <span>{loc.name}</span> <span>{loc.phone}</span>
            </a>
          ))}
        </div>
      </div>
    </ModalDialog>
  );
}
