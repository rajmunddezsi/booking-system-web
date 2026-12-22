import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import type { Room } from "../features/rooms/rooms.types";
import { getRoomById } from "../features/rooms/rooms.api";
import {
  AlertIcon,
  ArrowLeftIcon,
  RoomIcon,
  UsersIcon,
} from "../components/Icon/Icon";
import styles from "./RoomsDetailPage.module.css";

const MAX_VISIBLE_SEATS = 48;

export function RoomsDetailPage() {
  const { roomId } = useParams<{ roomId: string }>();

  if (!roomId) {
    return (
      <section className={styles.panel}>
        <div>
          <BackLink />
        </div>
        <div className={`${styles.status} ${styles.error}`} role="alert">
          <AlertIcon />
          Missing room ID.
        </div>
      </section>
    );
  }

  // Keyed by roomId so state resets when navigating between rooms.
  return <RoomDetails key={roomId} roomId={roomId} />;
}

function BackLink() {
  return (
    <Link to="/rooms" className={styles.back}>
      <ArrowLeftIcon width={18} height={18} />
      Back to rooms
    </Link>
  );
}

function RoomDetails({ roomId }: { roomId: string }) {
  const [room, setRoom] = useState<Room | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    async function loadData() {
      try {
        const data = await getRoomById(roomId, controller.signal);

        if (!controller.signal.aborted) {
          setRoom(data);
        }
      } catch (err) {
        if (controller.signal.aborted) {
          return;
        }
        setError(err instanceof Error ? err.message : "Failed to fetch room!");
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    loadData();

    return () => controller.abort();
  }, [roomId]);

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
        Loading room…
      </div>
    );
  } else if (!room) {
    content = <div className={styles.status}>Room not found.</div>;
  } else {
    const visibleSeats = Math.min(room.capacity, MAX_VISIBLE_SEATS);
    const hiddenSeats = room.capacity - visibleSeats;

    content = (
      <>
        <header className={styles.header}>
          <span className={styles.avatar} aria-hidden="true">
            {room.name.charAt(0).toUpperCase()}
          </span>
          <div className={styles.headerText}>
            <h1 className={styles.title}>{room.name}</h1>
            <span className={styles.roomId}>ID · {room.id}</span>
          </div>
        </header>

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

        <section className={styles.tile} aria-labelledby="seats-title">
          <div className={styles.tileHeader}>
            <h2 id="seats-title" className={styles.tileTitle}>
              Seats
            </h2>
            <span className={styles.chip}>{room.capacity} seats</span>
          </div>
          <ul
            className={styles.seats}
            aria-label={`${room.capacity} seats in this room`}
          >
            {Array.from({ length: visibleSeats }, (_, index) => (
              <li key={index} className={styles.seat} aria-hidden="true" />
            ))}
            {hiddenSeats > 0 && (
              <li className={styles.moreSeats}>+{hiddenSeats}</li>
            )}
          </ul>
        </section>
      </>
    );
  }

  return (
    <section className={styles.panel}>
      <div>
        <BackLink />
      </div>
      {content}
    </section>
  );
}
