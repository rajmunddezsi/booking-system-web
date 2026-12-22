import type { Room } from "./rooms.types";

export type CapacityStats = {
  totalCapacity: number;
  maxCapacity: number;
  averageCapacity: number;
  largestRoom: Room | undefined;
};

export const getCapacityStats = (rooms: Room[]): CapacityStats => {
  const totalCapacity = rooms.reduce((sum, room) => sum + room.capacity, 0);
  const maxCapacity = Math.max(0, ...rooms.map((room) => room.capacity));
  const averageCapacity =
    rooms.length > 0 ? Math.round(totalCapacity / rooms.length) : 0;
  const largestRoom = rooms.find((room) => room.capacity === maxCapacity);

  return { totalCapacity, maxCapacity, averageCapacity, largestRoom };
};
