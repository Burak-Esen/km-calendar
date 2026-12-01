import argon2 from "argon2";
import jwt from "jsonwebtoken";
import { UserModel } from "../user/user.model.ts";
import { AppError } from "../../shared/errors.ts";
import configs from "../../config/config.ts";
import { publicUser } from "./auth.helper.ts";


export async function register(name: string, email: string, password: string) {
  const existing = await UserModel.exists({ email });
  if (existing) throw new AppError(409, "Email is already registered.");

  const passwordHash = await argon2.hash(password, {
    type: argon2.argon2id,
    memoryCost: 19456,
    timeCost: 2,
    parallelism: 1
  });

  const user = await UserModel.create({ name, email, passwordHash, role: "user" });
  return publicUser(user);
}


export async function login(email: string, password: string) {
  const user = await UserModel.findOne({ email }).select("+passwordHash");
  if (!user) throw new AppError(401, "Invalid email or password.");

  if (!user.isActive) throw new AppError(401, "Your account is deactivated.");

  const valid = await argon2.verify(user.passwordHash, password);
  if (!valid) throw new AppError(401, "Invalid email or password.");

  await UserModel.findByIdAndUpdate(user._id, { lastActivity: new Date() });

  const payload = publicUser(user);
  const token = jwt.sign(payload, configs.secret, { expiresIn: "1h" });
  return { token, user: payload };
}
