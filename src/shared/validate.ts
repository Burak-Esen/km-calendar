import type { RequestHandler } from "express";
import type { ZodType } from "zod";
import { AppError } from "./errors.ts";

export const validate = (schema: ZodType): RequestHandler => (req, _res, next) => {
  const result = schema.safeParse({
    body: req.body,
    params: req.params,
    query: req.query
  });
  if (!result.success) {
    next(new AppError(400, result.error.issues.map(i => `${i.path.join(".")}: ${i.message}`).join("; ")));
    return;
  }
  Object.assign(req, result.data);
  next();
};
