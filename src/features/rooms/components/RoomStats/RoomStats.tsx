import type { Room } from "../../rooms.types";
import { RoomIcon, UsersIcon } from "../../../../components/Icon/Icon";
import styles from "./RoomStats.module.css";

type RoomStatsProps = {
  room: Room;
};

export function RoomStats({ room }: RoomStatsProps) {
  return (
    <ul className={styles.stats}>
      <li className={`${styles.statCard} ${styles.toneBlue}`}>
        <span className={styles.statIcon}>
          <UsersIcon />
        </span>
        <span className={styles.statBody}>
          <span className={styles.statLabel}>Capacity</span>
          <span className={styles.statValue}>{room.capacity} people</span>
        </span>
      </li>
      <li className={`${styles.statCard} ${styles.tonePurple}`}>
        <span className={styles.statIcon}>
          <RoomIcon />
        </span>
        <span className={styles.statBody}>
          <span className={styles.statLabel}>Room ID</span>
          <span className={styles.statValue}>{room.id}</span>
        </span>
      </li>
    </ul>
  );
}
