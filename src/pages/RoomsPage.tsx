import { useEffect, useState } from "react";
import { Link } from "react-router";
import type { Room } from "../features/rooms/rooms.types";
import { getRooms } from "../features/rooms/rooms.api";
import {
  AlertIcon,
  ChartIcon,
  RoomIcon,
  SparklesIcon,
  UsersIcon,
} from "../components/Icon/Icon";
import styles from "./RoomsPage.module.css";

const avatarTones = [
  styles.toneBlue,
  styles.tonePurple,
  styles.toneGreen,
  styles.toneYellow,
];

export function RoomsPage() {
  const [rooms, setRooms] = useState<Room[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    async function loadData() {
      try {
        const data = await getRooms(controller.signal);

        if (!controller.signal.aborted) {
          setRooms(data);
        }
      } catch (err) {
        if (controller.signal.aborted) {
          return;
        }
        setError(err instanceof Error ? err.message : "Failed to fetch rooms!");
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    loadData();

    return () => controller.abort();
  }, []);

  const totalCapacity = rooms.reduce((sum, room) => sum + room.capacity, 0);
  const maxCapacity = Math.max(0, ...rooms.map((room) => room.capacity));
  const averageCapacity =
    rooms.length > 0 ? Math.round(totalCapacity / rooms.length) : 0;
  const largestRoom = rooms.find((room) => room.capacity === maxCapacity);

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

  let content;

  if (error) {
    content = (
      <div className={`${styles.status} ${styles.error}`} role="alert">
        <AlertIcon />
        {error}
      </div>
    );
  } else if (isLoading) {
    content = (
      <div className={styles.status} role="status">
        <span className={styles.spinner} aria-hidden="true" />
        Loading rooms…
      </div>
    );
  } else if (rooms.length === 0) {
    content = <div className={styles.status}>No rooms found.</div>;
  } else {
    content = (
      <>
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

        <table className={styles.table}>
          <thead>
            <tr>
              <th scope="col">Room</th>
              <th scope="col">Capacity</th>
              <th scope="col" className={styles.share}>
                Share of total
              </th>
            </tr>
          </thead>
          <tbody>
            {rooms.map((room, index) => {
              const fill =
                maxCapacity > 0 ? (room.capacity / maxCapacity) * 100 : 0;
              const share =
                totalCapacity > 0
                  ? Math.round((room.capacity / totalCapacity) * 100)
                  : 0;

              return (
                <tr key={room.id}>
                  <td data-label="Room">
                    <span className={styles.room}>
                      <span
                        className={`${styles.avatar} ${avatarTones[index % avatarTones.length]}`}
                        aria-hidden="true"
                      >
                        {room.name.charAt(0).toUpperCase()}
                      </span>
                      <span className={styles.roomText}>
                        <Link
                          to={`/rooms/${encodeURIComponent(room.id)}`}
                          className={styles.roomName}
                        >
                          {room.name}
                        </Link>
                        <span className={styles.roomId}>ID · {room.id}</span>
                      </span>
                    </span>
                  </td>
                  <td data-label="Capacity">
                    <span className={styles.capacity}>
                      <span className={styles.track} aria-hidden="true">
                        <span
                          className={styles.fill}
                          style={{ width: `${fill}%` }}
                        />
                      </span>
                      <span className={styles.capacityValue}>
                        {room.capacity} people
                      </span>
                    </span>
                  </td>
                  <td data-label="Share of total" className={styles.share}>
                    <span className={styles.chip}>{share}%</span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </>
    );
  }

  return (
    <section className={styles.panel}>
      <header className={styles.header}>
        <div>
          <h1 className={styles.title}>Rooms</h1>
          <p className={styles.subtitle}>
            Every room available for booking, with capacity at a glance.
          </p>
        </div>
        {!isLoading && !error && (
          <span className={styles.count}>
            <RoomIcon width={18} height={18} />
            {rooms.length} rooms
          </span>
        )}
      </header>

      {content}
    </section>
  );
}
