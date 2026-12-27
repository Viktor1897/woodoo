import type { ReactNode } from "react";
import { Heading } from "@/components/ui";
import { SiteImage } from "./SiteImage";
import styles from "./page-hero.module.css";

type PageHeroProps = {
  title: string;
  /** Wide lettering for proper names: a salon, the academy */
  wide?: boolean;
  as?: "h1" | "h2";
  tone?: "dark" | "academy";
  text: ReactNode;
  action?: ReactNode;
  image: { src: string; alt: string; position?: string };
  id?: string;
};

/** Solid block with a title and an action next to a full-height photo */
export function PageHero({
  title,
  wide = false,
  as = "h1",
  tone = "dark",
  text,
  action,
  image,
  id,
}: PageHeroProps) {
  return (
    <section id={id} data-theme={tone}>
      <div className={styles.frame}>
        <div className={styles.body}>
          <Heading as={as} size={wide ? "name" : "display"} className={wide ? styles.wide : undefined}>
            {title}
          </Heading>
          <div className={styles.foot}>
            <div className={styles.text}>{text}</div>
            {action ? (
              <div className={styles.action} data-hero-action={as === "h1" ? "" : undefined}>
                {action}
              </div>
            ) : null}
          </div>
        </div>
        <div className={styles.photo}>
          <SiteImage
            src={image.src}
            alt={image.alt}
            fill
            sizes="(max-width: 640px) 100vw, (min-width: 1520px) 600px, 42vw"
            preload={as === "h1"}
            style={{ objectPosition: image.position }}
          />
        </div>
      </div>
    </section>
  );
}
