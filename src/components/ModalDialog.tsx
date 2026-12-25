"use client";

import { useLayoutEffect, useRef, type ComponentPropsWithoutRef } from "react";
import styles from "./modal-dialog.module.css";

type ModalDialogProps = Omit<ComponentPropsWithoutRef<"dialog">, "open" | "onCancel" | "onClose"> & {
  onDismiss: () => void;
};

/** Mount to open, unmount to close. The native dialog traps and restores focus. */
export function ModalDialog({ onDismiss, className, ...props }: ModalDialogProps) {
  const ref = useRef<HTMLDialogElement>(null);

  useLayoutEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    dialog.showModal();
    return () => dialog.close();
  }, []);

  return (
    <dialog
      {...props}
      ref={ref}
      className={[styles.dialog, className].filter(Boolean).join(" ")}
      onCancel={(e) => {
        e.preventDefault();
        onDismiss();
      }}
    />
  );
}
