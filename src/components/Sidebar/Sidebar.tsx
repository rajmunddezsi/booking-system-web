import { Link, NavLink } from "react-router";
import { HomeIcon, RoomIcon } from "../Icon/Icon";
import styles from "./Sidebar.module.css";

const items = [
  { to: "/", label: "Home", icon: HomeIcon, end: true },
  { to: "/rooms", label: "Rooms", icon: RoomIcon, end: false },
];

export function Sidebar() {
  return (
    <aside className={styles.sidebar}>
      <Link to="/" className={styles.logo} aria-label="Booking System home">
        <span className={styles.logoMark} aria-hidden="true">
          <span />
          <span />
          <span />
        </span>
      </Link>

      <nav aria-label="Sidebar navigation" className={styles.nav}>
        {items.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            title={label}
            aria-label={label}
            className={({ isActive }) =>
              isActive ? `${styles.item} ${styles.active}` : styles.item
            }
          >
            <Icon />
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
