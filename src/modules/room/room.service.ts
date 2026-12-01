import { RoomModel } from "./room.model.ts";
import { AppError } from "../../shared/errors.ts";

export async function listRooms() {
  return RoomModel.find({ isActive: true }).sort({ name: 1 });
}
export async function createRoom(input: { name: string; description?: string; capacity: number }) {
  return RoomModel.create(input);
}
export async function updateRoom(roomId: string, input: Record<string, unknown>) {
  const room = await RoomModel.findOneAndUpdate({ _id: roomId, isActive: true }, input, { new: true, runValidators: true });
  if (!room) throw new AppError(404, "Room not found.");
  return room;
}
export async function removeRoom(roomId: string) {
  // Soft-delete so historical bookings remain meaningful.
  const room = await RoomModel.findByIdAndUpdate(roomId, { isActive: false }, { new: true });
  if (!room) throw new AppError(404, "Room not found.");
  return room;
}
