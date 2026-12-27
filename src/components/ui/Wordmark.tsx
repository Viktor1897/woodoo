import type { ComponentPropsWithoutRef } from "react";
import styles from "./wordmark.module.css";

/** The typeset logo. Set the font size from the place that uses it. */
export function Wordmark({ className, ...props }: Omit<ComponentPropsWithoutRef<"span">, "children">) {
  return (
    <span {...props} className={[styles.wordmark, className].filter(Boolean).join(" ")}>
      SIMPLE.
    </span>
  );
}
