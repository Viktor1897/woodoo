import type { ComponentPropsWithoutRef } from "react";
import styles from "./ruled-list.module.css";

type RuledListProps = Omit<ComponentPropsWithoutRef<"ul">, "children"> & {
  items: { figure: string; title: string; text?: string }[];
  /** compact is for years and numbers that only mark the order */
  size?: "default" | "compact";
  titleAs?: "h2" | "h3" | "p";
};

/** Rows led by a large figure: discounts, facts, conditions */
export function RuledList({
  items,
  size = "default",
  titleAs: Title = "h3",
  className,
  ...props
}: RuledListProps) {
  return (
    <ul
      {...props}
      className={[styles.list, className].filter(Boolean).join(" ")}
      data-size={size}
    >
      {items.map((item) => (
        <li key={`${item.figure} ${item.title}`} className={styles.row}>
          <p className={styles.figure}>{item.figure}</p>
          <Title className={styles.title}>{item.title}</Title>
          {item.text ? <p className={styles.text}>{item.text}</p> : null}
        </li>
      ))}
    </ul>
  );
}
