import type { ErrorRequestHandler } from "express";
import { AppError } from "./errors.ts";


export const errorMiddleware: ErrorRequestHandler = (error, _req, res, _next) => {
  if (error instanceof AppError) {
    res.status(error.statusCode).json({ error: error.message });
    return;
  }
  if (error?.name === "ValidationError") {
    res.status(400).json({ error: error.message });
    return;
  }
  if (error?.code === 11000) {
    res.status(409).json({ error: "A record with these details already exists." });
    return;
  }
  console.error(error);
  res.status(500).json({ error: "Internal server error" });
};
