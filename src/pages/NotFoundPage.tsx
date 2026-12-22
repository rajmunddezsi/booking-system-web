import { Link } from "react-router";
import { ArrowLeftIcon, RoomIcon } from "../components/Icon/Icon";
import styles from "./pages.module.css";

export function NotFoundPage() {
  return (
    <section className={`${styles.panel} ${styles.notFound}`}>
      <span className={styles.code}>404</span>
      <h1 className={styles.panelTitle}>Page not found</h1>
      <p className={styles.notFoundText}>
        The page you are looking for doesn't exist or has been moved.
      </p>
      <div className={styles.actions}>
        <Link to="/" className={`${styles.pill} ${styles.pillPrimary}`}>
          <ArrowLeftIcon width={18} height={18} />
          Back to home
        </Link>
        <Link to="/rooms" className={styles.pill}>
          <RoomIcon width={18} height={18} />
          View rooms
        </Link>
      </div>
    </section>
  );
}
