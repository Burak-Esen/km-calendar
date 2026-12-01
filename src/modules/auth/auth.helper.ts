import type { AuthUser } from "./auth.types.ts";
import { type UserDocument } from "../user/user.model.ts";

export const publicUser = (user: UserDocument): AuthUser => ({
  id: user._id.toString(),
  email: user.email,
  name: user.name,
  role: user.role
});
