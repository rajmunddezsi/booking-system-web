import { useId } from "react";
import styles from "./RoomSeats.module.css";

const MAX_VISIBLE_SEATS = 48;

type RoomSeatsProps = {
  capacity: number;
};

export function RoomSeats({ capacity }: RoomSeatsProps) {
  const titleId = useId();
  const visibleSeats = Math.min(capacity, MAX_VISIBLE_SEATS);
  const hiddenSeats = capacity - visibleSeats;

  return (
    <section className={styles.tile} aria-labelledby={titleId}>
      <div className={styles.tileHeader}>
        <h2 id={titleId} className={styles.tileTitle}>
          Seats
        </h2>
        <span className={styles.chip}>{capacity} seats</span>
      </div>
      <ul className={styles.seats} aria-label={`${capacity} seats in this room`}>
        {Array.from({ length: visibleSeats }, (_, index) => (
          <li key={index} className={styles.seat} aria-hidden="true" />
        ))}
        {hiddenSeats > 0 && <li className={styles.moreSeats}>+{hiddenSeats}</li>}
      </ul>
    </section>
  );
}
