import type { ComponentPropsWithoutRef } from "react";
import styles from "./eyebrow.module.css";

type EyebrowProps = ComponentPropsWithoutRef<"p"> & {
  index?: string;
};

export function Eyebrow({ index, className, children, ...props }: EyebrowProps) {
  return (
    <p {...props} className={[styles.eyebrow, className].filter(Boolean).join(" ")}>
      {index ? `${index} / ` : null}
      {children}
    </p>
  );
}
