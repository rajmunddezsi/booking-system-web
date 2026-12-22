import { Link } from "react-router";
import type { Room } from "../../rooms.types";
import styles from "./RoomsTable.module.css";

type RoomsTableRowProps = {
  room: Room;
  /** Tone class for the avatar background. */
  tone: string;
  /** Capacity relative to the largest room, 0–100. */
  fill: number;
  /** Share of the total capacity, 0–100. */
  share: number;
};

export function RoomsTableRow({ room, tone, fill, share }: RoomsTableRowProps) {
  return (
    <tr>
      <td data-label="Room">
        <span className={styles.room}>
          <span className={`${styles.avatar} ${tone}`} aria-hidden="true">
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
            <span className={styles.fill} style={{ width: `${fill}%` }} />
          </span>
          <span className={styles.capacityValue}>{room.capacity} people</span>
        </span>
      </td>
      <td data-label="Share of total" className={styles.share}>
        <span className={styles.chip}>{share}%</span>
      </td>
    </tr>
  );
}
