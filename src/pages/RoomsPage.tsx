import { PageHeader } from "../components/PageHeader/PageHeader";
import { StatusMessage } from "../components/StatusMessage/StatusMessage";
import { RoomIcon } from "../components/Icon/Icon";
import { useRooms } from "../features/rooms/hooks/useRooms";
import { RoomsSummary } from "../features/rooms/components/RoomsSummary/RoomsSummary";
import { RoomsTable } from "../features/rooms/components/RoomsTable/RoomsTable";
import styles from "./RoomsPage.module.css";

export function RoomsPage() {
  const { rooms, isLoading, error } = useRooms();

  let content;

  if (error) {
    content = <StatusMessage variant="error">{error}</StatusMessage>;
  } else if (isLoading) {
    content = <StatusMessage variant="loading">Loading rooms…</StatusMessage>;
  } else if (rooms.length === 0) {
    content = <StatusMessage variant="empty">No rooms found.</StatusMessage>;
  } else {
    content = (
      <>
        <RoomsSummary rooms={rooms} />
        <RoomsTable rooms={rooms} />
      </>
    );
  }

  return (
    <section className={styles.panel}>
      <PageHeader
        title="Rooms"
        subtitle="Every room available for booking, with capacity at a glance."
        aside={
          !isLoading &&
          !error && (
            <span className={styles.count}>
              <RoomIcon width={18} height={18} />
              {rooms.length} rooms
            </span>
          )
        }
      />

      {content}
    </section>
  );
}
