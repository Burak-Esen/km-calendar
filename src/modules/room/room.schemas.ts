import { z } from "zod";

const roomInput = z.object({
  name: z.string().trim().min(1).max(100),
  description: z.string().trim().max(1000).optional(),
  capacity: z.number().int().positive()
});
export const createRoomSchema = z.object({ body: roomInput });
export const updateRoomSchema = z.object({
  params: z.object({ roomId: z.string().regex(/^[a-f\\d]{24}$/i) }),
  body: roomInput.partial().refine(v => Object.keys(v).length > 0, "At least one field is required")
});
export const roomIdSchema = z.object({ params: z.object({ roomId: z.string().regex(/^[a-f\\d]{24}$/i) }) });
