export type Room = {
  id: string;
  name: string;
  capacity: number;
};

export type RoomResponse = {
  data: Room[];
};

export type RoomDetailResponse = {
  data: Room;
};
