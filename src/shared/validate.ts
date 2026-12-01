import type { RequestHandler } from "express";
import type { ZodType } from "zod";
import { AppError } from "./errors.ts";

interface ReqParts {
  body?: object;
  params?: object;
  query?: object;
}

export const validate = (schema: ZodType<ReqParts>): RequestHandler => (req, _res, next) => {
  const result = schema.safeParse({
    body: req.body,
    params: req.params,
    query: req.query
  });
  if (!result.success) {
    next(new AppError(400, result.error.issues.map(i => `${i.path.join(".")}: ${i.message}`).join("; ")));
    return;
  }
  Object.assign(req, { body: result.data.body, params: result.data.params });
  next();
};
