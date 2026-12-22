import type { Room } from "../../rooms.types";
import { getCapacityStats } from "../../rooms.utils";
import {
  ChartIcon,
  RoomIcon,
  SparklesIcon,
  UsersIcon,
} from "../../../../components/Icon/Icon";
import styles from "./RoomsSummary.module.css";

type RoomsSummaryProps = {
  rooms: Room[];
};

export function RoomsSummary({ rooms }: RoomsSummaryProps) {
  const { totalCapacity, averageCapacity, largestRoom } =
    getCapacityStats(rooms);

  const stats = [
    {
      label: "Total rooms",
      value: rooms.length,
      icon: RoomIcon,
      tone: styles.toneBlue,
    },
    {
      label: "Total capacity",
      value: totalCapacity,
      icon: UsersIcon,
      tone: styles.tonePurple,
    },
    {
      label: "Average capacity",
      value: averageCapacity,
      icon: ChartIcon,
      tone: styles.toneGreen,
    },
    {
      label: "Largest room",
      value: largestRoom?.name ?? "–",
      icon: SparklesIcon,
      tone: styles.toneYellow,
    },
  ];

  return (
    <ul className={styles.stats}>
      {stats.map(({ label, value, icon: Icon, tone }) => (
        <li key={label} className={`${styles.statCard} ${tone}`}>
          <span className={styles.statIcon}>
            <Icon />
          </span>
          <span className={styles.statBody}>
            <span className={styles.statLabel}>{label}</span>
            <span className={styles.statValue}>{value}</span>
          </span>
        </li>
      ))}
    </ul>
  );
}
