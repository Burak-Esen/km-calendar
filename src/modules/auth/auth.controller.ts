import type { Request, Response } from "express";
import * as service from "./auth.service.ts";

export async function register(req: Request, res: Response) {
  const user = await service.register(req.body.name, req.body.email, req.body.password);
  res.status(201).json({ user });
}
export async function login(req: Request, res: Response) {
  res.json(await service.login(req.body.email, req.body.password));
}
export async function me(req: Request, res: Response) {
  res.json({ user: req.user });
}
