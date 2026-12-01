import mongoose from "mongoose";
import { BookingModel, /*type BookingDocument*/ } from "./booking.model.ts";
import { RoomModel } from "../room/room.model.ts";
import { AppError } from "../../shared/errors.ts";

const blockingStatuses = ["pending", "approved"] as const;

export async function createBooking(userId: string, roomId: string, startsAtText: string, endsAtText: string) {
  const startsAt = new Date(startsAtText);
  const endsAt = new Date(endsAtText);
  if (startsAt <= new Date() || endsAt <= startsAt) {
    throw new AppError(400, "The start must be in the future and the end must be after the start.");
  }

  const session = await mongoose.startSession();
  let created: any; // BookingDocument | unknown;
  try {
    await session.withTransaction(async () => {
      const room = await RoomModel.findOne({ _id: roomId, isActive: true }).session(session);
      if (!room) throw new AppError(404, "Room not found.");

      // Touch the same room document in every booking transaction. Concurrent requests
      // for one room then conflict/retry instead of both passing the overlap check.
      const lock = await RoomModel.updateOne(
        { _id: roomId },
        { $inc: { scheduleVersion: 1 } },
        { session }
      );
      if (lock.modifiedCount !== 1) throw new AppError(404, "Room not found.");

      const overlap = await BookingModel.exists({
        room: roomId,
        status: { $in: blockingStatuses },
        startsAt: { $lt: endsAt },
        endsAt: { $gt: startsAt }
      }).session(session);
      if (overlap) throw new AppError(409, "This room is already requested or assigned for part of that time.");

      [created] = await BookingModel.create([{
        room: roomId, requestedBy: userId, startsAt, endsAt, status: "pending"
      }], { session });
    });
  } finally {
    await session.endSession();
  }
  return created;
}

export async function listAvailability(fromText: string, toText: string) {
  const from = new Date(fromText);
  const to = new Date(toText);
  if (to <= from) throw new AppError(400, "`to` must be later than `from`.");
  const rooms = await RoomModel.find({ isActive: true }).sort({ name: 1 });
  const bookings = await BookingModel.find({
    room: { $in: rooms.map(r => r._id) },
    status: { $in: blockingStatuses },
    startsAt: { $lt: to },
    endsAt: { $gt: from }
  }).select("room startsAt endsAt status");
  return rooms.map(room => {
    const roomBookings = bookings.filter(b => b.room.toString() === room.id);
    return {
      room,
      available: roomBookings.length === 0,
      conflicts: roomBookings.map(b => ({
        startsAt: b.startsAt,
        endsAt: b.endsAt,
        status: b.status
      }))
    };
  });
}

export async function listMine(userId: string) {
  return BookingModel.find({ requestedBy: userId }).populate("room", "name capacity").sort({ startsAt: -1 });
}
export async function listPending() {
  return BookingModel.find({ status: "pending" })
    .populate("room", "name capacity")
    .populate("requestedBy", "name email")
    .sort({ startsAt: 1 });
}
export async function review(bookingId: string, managerId: string, decision: "approve" | "reject", note?: string) {
  const booking = await BookingModel.findOneAndUpdate(
    { _id: bookingId, status: "pending" },
    {
      status: decision === "approve" ? "approved" : "rejected",
      reviewedBy: managerId,
      reviewedAt: new Date(),
      ...(note ? { reviewNote: note } : {})
    },
    { new: true, runValidators: true }
  ).populate("room", "name").populate("requestedBy", "name email");
  if (!booking) throw new AppError(404, "Pending booking not found; it may already have been reviewed.");
  return booking;
}
export async function cancel(bookingId: string, userId: string) {
  const booking = await BookingModel.findOneAndUpdate(
    { _id: bookingId, requestedBy: userId, status: "pending" },
    { status: "cancelled" },
    { new: true }
  );
  if (!booking) throw new AppError(404, "Pending booking not found.");
  return booking;
}
