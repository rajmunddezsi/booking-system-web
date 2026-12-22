import { NavLink } from "react-router";
import { CalendarIcon, HomeIcon, RoomIcon } from "../Icon/Icon";
import styles from "./Navigation.module.css";

const navItems = [
  { to: "/", label: "Home", icon: HomeIcon, end: true },
  { to: "/rooms", label: "Rooms", icon: RoomIcon, end: false },
];

const today = new Intl.DateTimeFormat("en-US", {
  month: "long",
  day: "numeric",
  year: "numeric",
}).format(new Date());

export function Navigation() {
  return (
    <header className={styles.header}>
      <nav aria-label="Main navigation">
        <ul className={styles.list}>
          {navItems.map(({ to, label, icon: Icon, end }) => (
            <li key={to}>
              <NavLink
                to={to}
                end={end}
                className={({ isActive }) =>
                  isActive ? `${styles.link} ${styles.active}` : styles.link
                }
              >
                <Icon width={18} height={18} />
                {label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      <span className={styles.date}>
        <CalendarIcon width={18} height={18} />
        {today}
      </span>
    </header>
  );
}
