import type { Request, Response } from "express";

import * as service from "./room.service.ts";

export async function list(_req: Request, res: Response) { res.json({ rooms: await service.listRooms() }); }
export async function create(req: Request, res: Response) { res.status(201).json({ room: await service.createRoom(req.body) }); }
export async function update(req: Request, res: Response) { res.json({ room: await service.updateRoom(req.params.roomId as string, req.body) }); }
export async function remove(req: Request, res: Response) { await service.removeRoom(req.params.roomId as string); res.status(204).send(); }
