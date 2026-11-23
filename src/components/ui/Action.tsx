import Link from "next/link";
import type { ComponentPropsWithoutRef } from "react";
import styles from "./action.module.css";

type ActionProps = {
  variant?: "primary" | "secondary" | "ghost" | "dark";
  size?: "default" | "compact";
  bracketed?: boolean;
};

export function Button({
  variant = "primary",
  size = "default",
  bracketed = false,
  type = "button",
  className,
  ...props
}: ActionProps & ComponentPropsWithoutRef<"button">) {
  return (
    <button
      {...props}
      type={type}
      className={[styles.action, className].filter(Boolean).join(" ")}
      data-variant={variant}
      data-size={size}
      data-bracketed={bracketed ? "true" : "false"}
    />
  );
}

export function ButtonLink({
  variant = "primary",
  size = "default",
  bracketed = false,
  className,
  href,
  ...props
}: ActionProps & ComponentPropsWithoutRef<"a"> & { href: string }) {
  const isInternalRoute = href.startsWith("/") && !href.startsWith("//");

  if (isInternalRoute) {
    return (
      <Link
        {...props}
        href={href}
        className={[styles.action, className].filter(Boolean).join(" ")}
        data-variant={variant}
        data-size={size}
        data-bracketed={bracketed ? "true" : "false"}
      />
    );
  }

  return (
    <a
      {...props}
      href={href}
      className={[styles.action, className].filter(Boolean).join(" ")}
      data-variant={variant}
      data-size={size}
      data-bracketed={bracketed ? "true" : "false"}
    />
  );
}
