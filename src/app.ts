import express from "express";
import cors from "cors";
import rateLimit from "express-rate-limit";

import { errorMiddleware } from "./shared/error-middleware.ts";
import configs from "./config/config.ts";
import apiRouter from "./routes.ts";

export const app = express();

app.disable("x-powered-by");

app.use(cors({ origin: configs.corsOrigin }));
app.use(express.json({ limit: "1mb" }));

app.use(express.urlencoded({
  extended: true,
  limit: "100kb"
}));

app.use("/api", rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 200,
  legacyHeaders: false
}));


app.get("/health", (_req, res) => res.json({ STATUS: "OK" }));
app.use("/api", apiRouter);
app.use((_req, res) => res.status(404).json({ error: "Path not found" }));

app.use(errorMiddleware);
