import { Schema, model, type HydratedDocumentFromSchema } from "mongoose";

export const bookingStatuses = ["pending", "approved", "rejected", "cancelled"] as const;
const bookingSchema = new Schema({
  room: { type: Schema.Types.ObjectId, ref: "room", required: true, index: true },
  requestedBy: { type: Schema.Types.ObjectId, ref: "user", required: true, index: true },
  startsAt: { type: Date, required: true },
  endsAt: { type: Date, required: true },
  status: { type: String, enum: bookingStatuses, default: "pending", required: true, index: true },
  reviewedBy: { type: Schema.Types.ObjectId, ref: "user" },
  reviewedAt: { type: Date },
  reviewNote: { type: String, maxlength: 500 }
}, { timestamps: true });

bookingSchema.index({ room: 1, startsAt: 1, endsAt: 1, status: 1 });
export const BookingModel = model("booking", bookingSchema);
export type BookingDocument = HydratedDocumentFromSchema<typeof bookingSchema>;

