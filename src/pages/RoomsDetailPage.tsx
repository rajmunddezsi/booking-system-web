import { useParams } from "react-router";
import { BackLink } from "../components/BackLink/BackLink";
import { StatusMessage } from "../components/StatusMessage/StatusMessage";
import { useRoom } from "../features/rooms/hooks/useRoom";
import { RoomHeader } from "../features/rooms/components/RoomHeader/RoomHeader";
import { RoomStats } from "../features/rooms/components/RoomStats/RoomStats";
import { RoomSeats } from "../features/rooms/components/RoomSeats/RoomSeats";
import styles from "./RoomsDetailPage.module.css";

export function RoomsDetailPage() {
  const { roomId } = useParams<{ roomId: string }>();

  if (!roomId) {
    return (
      <section className={styles.panel}>
        <div>
          <BackLink to="/rooms">Back to rooms</BackLink>
        </div>
        <StatusMessage variant="error">Missing room ID.</StatusMessage>
      </section>
    );
  }

  // Keyed by roomId so state resets when navigating between rooms.
  return <RoomDetails key={roomId} roomId={roomId} />;
}

function RoomDetails({ roomId }: { roomId: string }) {
  const { room, isLoading, error } = useRoom(roomId);

  let content;

  if (error) {
    content = <StatusMessage variant="error">{error}</StatusMessage>;
  } else if (isLoading) {
    content = <StatusMessage variant="loading">Loading room…</StatusMessage>;
  } else if (!room) {
    content = <StatusMessage variant="empty">Room not found.</StatusMessage>;
  } else {
    content = (
      <>
        <RoomHeader room={room} />
        <RoomStats room={room} />
        <RoomSeats capacity={room.capacity} />
      </>
    );
  }

  return (
    <section className={styles.panel}>
      <div>
        <BackLink to="/rooms">Back to rooms</BackLink>
      </div>
      {content}
    </section>
  );
}
