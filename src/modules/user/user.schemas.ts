import { z } from "zod";

export const createManagedUserSchema = z.object({
  body: z.object({
    name: z.string().trim().min(1).max(120),
    email: z.email().transform(v => v.toLowerCase()),
    password: z.string().min(6).max(32),
    role: z.enum(["manager", "user"])
  })
});
