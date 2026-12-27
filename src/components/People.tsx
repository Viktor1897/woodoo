import type { Locale, TeamMember } from "@/data/simple";
import { Heading } from "@/components/ui";
import { SiteImage } from "./SiteImage";
import styles from "./subpages.module.css";

type PeopleProps = {
  members: TeamMember[];
  locale: Locale;
};

export function People({ members, locale }: PeopleProps) {
  return (
    <div className={styles.people}>
      {members.map((member) => (
        <article key={member.id} className={styles.person}>
          <div className={styles.portrait}>
            <SiteImage
              src={member.image}
              alt={member.imageAlt[locale]}
              fill
              sizes="(max-width: 900px) 50vw, 33vw"
            />
          </div>
          <Heading as="h3" size="title">
            {member.name}
          </Heading>
          <p>{member.role[locale]}</p>
          <p>{member.bio[locale]}</p>
        </article>
      ))}
    </div>
  );
}
