import type { UserRole } from "../user/user.model.ts";

export interface AuthUser {
  id: string;
  email: string;
  name: string;
  role: UserRole;
}
