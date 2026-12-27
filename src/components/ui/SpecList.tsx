import type { ComponentPropsWithoutRef, ReactNode } from "react";
import styles from "./spec-list.module.css";

type SpecListProps = Omit<ComponentPropsWithoutRef<"dl">, "children"> & {
  items: { term: string; value: ReactNode }[];
};

/** Short facts: phone, hours, price */
export function SpecList({ items, className, ...props }: SpecListProps) {
  return (
    <dl {...props} className={[styles.list, className].filter(Boolean).join(" ")}>
      {items.map((item) => (
        <div key={item.term} className={styles.row}>
          <dt>{item.term}</dt>
          <dd>{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}
