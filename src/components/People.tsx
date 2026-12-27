import Image from "next/image";
import type { BarberProfile, Locale } from "@/data/simple";
import { Heading } from "@/components/ui";
import styles from "./subpages.module.css";

type PeopleProps = {
  barbers: BarberProfile[];
  locale: Locale;
  /** The branch is needed on the shared team page, not on a salon's own page */
  showBranch?: boolean;
};

export function People({ barbers, locale, showBranch = false }: PeopleProps) {
  return (
    <div className={styles.people}>
      {barbers.map((barber) => (
        <article key={barber.id} className={styles.person}>
          <div className={styles.portrait}>
            <Image
              src={barber.image}
              alt={barber.imageAlt[locale]}
              fill
              sizes="(max-width: 900px) 50vw, 25vw"
            />
          </div>
          <Heading as="h3" size="title">
            {barber.name}
          </Heading>
          <p>
            {barber.tier}
            {showBranch ? `, ${barber.branchName}` : null}
          </p>
          <p>{barber.specialty[locale]}</p>
        </article>
      ))}
    </div>
  );
}
