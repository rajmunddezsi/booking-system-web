import type { Room } from "../../rooms.types";
import { getCapacityStats } from "../../rooms.utils";
import { RoomsTableRow } from "./RoomsTableRow";
import styles from "./RoomsTable.module.css";

const avatarTones = [
  styles.toneBlue,
  styles.tonePurple,
  styles.toneGreen,
  styles.toneYellow,
];

type RoomsTableProps = {
  rooms: Room[];
};

export function RoomsTable({ rooms }: RoomsTableProps) {
  const { totalCapacity, maxCapacity } = getCapacityStats(rooms);

  return (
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
        {rooms.map((room, index) => (
          <RoomsTableRow
            key={room.id}
            room={room}
            tone={avatarTones[index % avatarTones.length]}
            fill={maxCapacity > 0 ? (room.capacity / maxCapacity) * 100 : 0}
            share={
              totalCapacity > 0
                ? Math.round((room.capacity / totalCapacity) * 100)
                : 0
            }
          />
        ))}
      </tbody>
    </table>
  );
}
