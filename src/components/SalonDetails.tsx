import { COPY, type Locale, type LocationItem } from "@/data/simple";
import { ButtonLink, Eyebrow, Heading, SpecList } from "@/components/ui";
import styles from "./salons.module.css";

type SalonDetailsProps = {
  location: LocationItem;
  locale: Locale;
  /** primary is the orange booking button, there is one per view */
  bookVariant?: "primary" | "dark";
  /** Hide the link on the salon's own page */
  showPageLink?: boolean;
};

export function SalonDetails({
  location,
  locale,
  bookVariant = "primary",
  showPageLink = true,
}: SalonDetailsProps) {
  const t = COPY[locale];

  return (
    <>
      <div>
        <Eyebrow index={location.index}>{location.district}</Eyebrow>
        <Heading as="h3" size="name" className={styles.name}>
          {location.name}
        </Heading>
        <p className={styles.address}>{location.address}</p>
        <p className={styles.note}>{location.note[locale]}</p>
      </div>

      <SpecList
        items={[
          {
            term: t.branches.phone,
            value: <a href={location.phoneHref}>{location.phone}</a>,
          },
          { term: t.branches.hours, value: location.hours[locale] },
          { term: t.branches.rating, value: location.rating[locale] },
        ]}
      />

      <div className={styles.actions}>
        <ButtonLink
          href={location.booksyUrl}
          target="_blank"
          rel="noopener noreferrer"
          variant={bookVariant}
          bracketed
        >
          {t.book}
        </ButtonLink>
        {showPageLink ? (
          <ButtonLink href={`/locations/${location.id}`} variant="secondary">
            {t.branches.openBranch}
          </ButtonLink>
        ) : null}
        <ButtonLink
          href={location.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          variant="secondary"
        >
          {t.branches.directions}
        </ButtonLink>
      </div>
    </>
  );
}
