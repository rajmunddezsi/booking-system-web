import type { ReactNode } from "react";
import { Link } from "react-router";
import { ArrowLeftIcon } from "../Icon/Icon";
import styles from "./BackLink.module.css";

type BackLinkProps = {
  to: string;
  children: ReactNode;
};

export function BackLink({ to, children }: BackLinkProps) {
  return (
    <Link to={to} className={styles.back}>
      <ArrowLeftIcon width={18} height={18} />
      {children}
    </Link>
  );
}
