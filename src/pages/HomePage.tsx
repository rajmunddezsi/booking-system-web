import { Link } from "react-router";
import {
  ArrowUpRightIcon,
  CalendarIcon,
  RoomIcon,
  UsersIcon,
} from "../components/Icon/Icon";
import styles from "./pages.module.css";

const features = [
  {
    title: "Browse rooms",
    text: "Every room in one clear overview.",
    icon: RoomIcon,
    tone: styles.featureBlue,
    status: "Available",
  },
  {
    title: "Check capacity",
    text: "Find the right space for your team.",
    icon: UsersIcon,
    tone: styles.featurePurple,
    status: "Available",
  },
  {
    title: "Plan reservations",
    text: "Book rooms and avoid double scheduling.",
    icon: CalendarIcon,
    tone: styles.featureGreen,
    status: "Coming soon",
  },
];

export function HomePage() {
  return (
    <div className={styles.homeGrid}>
      <section className={`${styles.panel} ${styles.welcome}`}>
        <div className={styles.orb} aria-hidden="true" />
        <h1 className={styles.welcomeTitle}>
          Welcome to Booking System
          <span>What would you like to do today?</span>
        </h1>
        <div className={styles.actions}>
          <Link to="/rooms" className={`${styles.pill} ${styles.pillPrimary}`}>
            <RoomIcon width={18} height={18} />
            Browse rooms
          </Link>
          <Link to="/rooms" className={styles.pill}>
            <UsersIcon width={18} height={18} />
            Check capacity
          </Link>
        </div>
      </section>

      <section className={styles.panel}>
        <div className={styles.panelHeader}>
          <h2 className={styles.panelTitle}>What you can do</h2>
          <Link to="/rooms" className={styles.pill}>
            <ArrowUpRightIcon width={18} height={18} />
            View rooms
          </Link>
        </div>

        <ul className={styles.featureList}>
          {features.map(({ title, text, icon: Icon, tone, status }) => (
            <li key={title} className={`${styles.feature} ${tone}`}>
              <span className={styles.featureIcon}>
                <Icon />
              </span>
              <div className={styles.featureBody}>
                <h3 className={styles.featureTitle}>{title}</h3>
                <p className={styles.featureText}>{text}</p>
              </div>
              <span className={styles.chip}>{status}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
