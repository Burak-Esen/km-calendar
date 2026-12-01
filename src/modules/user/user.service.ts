import argon2 from "argon2";
import { UserModel } from "./user.model.ts";
import { AppError } from "../../shared/errors.ts";

export async function createManagedUser(input: {
  name: string; email: string; password: string; role: "manager" | "user";
}) {
  if (await UserModel.exists({ email: input.email })) {
    throw new AppError(409, "Email is already registered.");
  }
  const passwordHash = await argon2.hash(input.password, {
    type: argon2.argon2id,
    memoryCost: 19456,
    timeCost: 2,
    parallelism: 1
  });
  const user = await UserModel.create({
    name: input.name,
    email: input.email,
    passwordHash,
    role: input.role,
    isActive: true
  });
  return { id: user.id, name: user.name, email: user.email, role: user.role, isActive: user.isActive };
}
