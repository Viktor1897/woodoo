import type { ComponentPropsWithoutRef } from "react";
import styles from "./choice.module.css";

type ChoiceProps = Omit<ComponentPropsWithoutRef<"button">, "type" | "aria-pressed"> & {
  selected: boolean;
};

/** One option out of a few. Put several in a ChoiceGroup with an aria-label. */
export function Choice({ selected, className, ...props }: ChoiceProps) {
  return (
    <button
      {...props}
      type="button"
      aria-pressed={selected}
      className={[styles.choice, className].filter(Boolean).join(" ")}
    />
  );
}

export function ChoiceGroup({
  className,
  ...props
}: ComponentPropsWithoutRef<"div"> & { "aria-label": string }) {
  return (
    <div
      {...props}
      role="group"
      className={[styles.group, className].filter(Boolean).join(" ")}
    />
  );
}
