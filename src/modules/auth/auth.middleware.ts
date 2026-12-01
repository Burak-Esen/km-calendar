import type { RequestHandler } from "express";
import jwt from "jsonwebtoken";

import config from "../../config/config.ts";
import { AppError } from "../../shared/errors.ts";
import type { AuthUser } from "./auth.types.ts";
import type { UserRole } from "../user/user.model.ts";

export const authenticate: RequestHandler = (req, _res, next) => {
  const header = req.header("authorization");
  if (!header?.startsWith("Bearer ")) return next(new AppError(401, "Authentication required."));
  try {
    const payload = jwt.verify(header.slice(7), config.secret) as AuthUser;
    req.user = payload;
    next();
  } catch {
    next(new AppError(401, "Invalid or expired token."));
  }
};

export const authorize = (...roles: UserRole[]): RequestHandler => (req, _res, next) => {
  if (!req.user) return next(new AppError(401, "Authentication required."));
  if (!roles.includes(req.user.role)) return next(new AppError(403, "You do not have permission to do this."));
  next();
};
