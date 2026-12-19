import type { Room, RoomResponse } from "./rooms.types";

export const getRooms = async (signal: AbortSignal): Promise<Room[]> => {
  const response = await fetch("/api/rooms", { signal });

  if (!response.ok) {
    throw new Error("Failed to fetch rooms");
  }

  const rooms: RoomResponse = await response.json();

  return rooms.data;
};
