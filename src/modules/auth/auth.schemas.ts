import { z } from "zod";

export const registerSchema = z.object({
  body: z.object({
    name: z.string().trim().min(1).max(120),
    email: z.email().transform(v => v.toLowerCase()),
    password: z.string().min(6).max(32)
  })
});

export const loginSchema = z.object({
  body: z.object({
    email: z.email().transform(v => v.toLowerCase()),
    password: z.string().min(1).max(128)
  })
});
