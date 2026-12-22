import { useEffect, useState } from "react";
import type { Room } from "../rooms.types";
import { getRoomById } from "../rooms.api";

export function useRoom(roomId: string) {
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

  return { room, isLoading, error };
}
