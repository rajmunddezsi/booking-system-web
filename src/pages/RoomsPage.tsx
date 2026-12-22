import { useEffect, useState } from "react";
import type { Room } from "../features/rooms/rooms.types";
import { getRooms } from "../features/rooms/rooms.api";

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

  if (error) {
    return <div>{error}</div>;
  }

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (rooms.length === 0) {
    return <div>No rooms found.</div>;
  }

  return (
    <div>
      {rooms.map((room) => (
        <div key={room.id}>
          Room ID: {room.id} - Room name: {room.name} - Capacity:{" "}
          {room.capacity}
        </div>
      ))}
    </div>
  );
}
