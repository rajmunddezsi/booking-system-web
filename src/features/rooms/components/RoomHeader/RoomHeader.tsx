import type { Room } from "../../rooms.types";
import styles from "./RoomHeader.module.css";

type RoomHeaderProps = {
  room: Room;
};

export function RoomHeader({ room }: RoomHeaderProps) {
  return (
    <header className={styles.header}>
      <span className={styles.avatar} aria-hidden="true">
        {room.name.charAt(0).toUpperCase()}
      </span>
      <div className={styles.headerText}>
        <h1 className={styles.title}>{room.name}</h1>
        <span className={styles.roomId}>ID · {room.id}</span>
      </div>
    </header>
  );
}
