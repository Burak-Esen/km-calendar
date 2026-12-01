import type { Request, Response } from "express";

import * as service from "./booking.service.ts";

export async function create(req: Request, res: Response) {
  res.status(201).json({ booking: await service.createBooking(req.user!.id, req.body.roomId, req.body.startsAt, req.body.endsAt) });
}
export async function availability(req: Request, res: Response) {
  res.json({ rooms: await service.listAvailability(req.query.from as string, req.query.to as string) });
}
export async function mine(req: Request, res: Response) {
  res.json({ bookings: await service.listMine(req.user!.id) });
}
export async function pending(_req: Request, res: Response) {
  res.json({ bookings: await service.listPending() });
}
export async function review(req: Request, res: Response) {
  res.json({ booking: await service.review(req.params.bookingId as string, req.user!.id, req.body.decision, req.body.note) });
}
export async function cancel(req: Request, res: Response) {
  await service.cancel(req.params.bookingId as string, req.user!.id);
  res.status(204).send();
}
