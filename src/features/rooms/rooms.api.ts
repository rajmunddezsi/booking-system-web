import type { Room, RoomDetailResponse, RoomResponse } from "./rooms.types";

export const getRooms = async (signal: AbortSignal): Promise<Room[]> => {
  const response = await fetch("/api/rooms", { signal });

  if (!response.ok) {
    throw new Error("Failed to fetch rooms");
  }

  const rooms: RoomResponse = await response.json();

  return rooms.data;
};

export const getRoomById = async (
  roomId: string,
  signal: AbortSignal,
): Promise<Room> => {
  const response = await fetch(`/api/rooms/${encodeURIComponent(roomId)}`, {
    signal,
  });

  if (response.status === 404) {
    throw new Error("Room not found");
  }

  if (!response.ok) {
    throw new Error("Failed to fetch room");
  }

  const room: RoomDetailResponse = await response.json();

  return room.data;
};
