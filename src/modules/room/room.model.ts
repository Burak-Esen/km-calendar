import { Schema, model } from "mongoose";

const roomSchema = new Schema({
  name: { type: String, required: true, trim: true, unique: true, maxlength: 100 },
  description: { type: String, trim: true, maxlength: 1000 },
  capacity: { type: Number, min: 1, required: true },
  isActive: { type: Boolean, default: true },
  // Incremented inside booking transactions to serialize competing reservations per room.
  scheduleVersion: { type: Number, default: 0, select: false }
}, { timestamps: true });

export const RoomModel = model("Room", roomSchema);
