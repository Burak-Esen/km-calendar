import type { Request, Response } from "express";

import { createManagedUser } from "./user.service.ts";

export async function create(req: Request, res: Response) {
  const user = await createManagedUser(req.body);
  res.status(201).json({ user });
}
