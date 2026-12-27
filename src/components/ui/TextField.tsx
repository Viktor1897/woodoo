import type { ComponentPropsWithoutRef } from "react";
import styles from "./text-field.module.css";

type TextFieldProps = ComponentPropsWithoutRef<"input"> & { label: string };

export function TextField({ label, className, ...props }: TextFieldProps) {
  return (
    <label className={[styles.field, className].filter(Boolean).join(" ")}>
      {label}
      <input type="text" {...props} className={styles.input} />
    </label>
  );
}
