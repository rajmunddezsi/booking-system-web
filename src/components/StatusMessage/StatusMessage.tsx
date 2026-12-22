import type { ReactNode } from "react";
import { AlertIcon } from "../Icon/Icon";
import styles from "./StatusMessage.module.css";

type StatusMessageProps = {
  variant: "loading" | "error" | "empty";
  children: ReactNode;
};

export function StatusMessage({ variant, children }: StatusMessageProps) {
  if (variant === "error") {
    return (
      <div className={`${styles.status} ${styles.error}`} role="alert">
        <AlertIcon />
        {children}
      </div>
    );
  }

  if (variant === "loading") {
    return (
      <div className={styles.status} role="status">
        <span className={styles.spinner} aria-hidden="true" />
        {children}
      </div>
    );
  }

  return <div className={styles.status}>{children}</div>;
}
