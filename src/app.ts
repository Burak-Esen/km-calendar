import express, { type Express, type Request, type Response } from 'express';
import cors from "cors";
import rateLimit from "express-rate-limit";

import { errorHandler } from './middlewares/errorHandler.ts';
import configs from "./config/config.ts";

export const app: Express = express();

app.disable("x-powered-by");

app.use(cors({ origin: configs.corsOrigin }));
app.use(express.json({ limit: "100kb" }));

app.use(express.urlencoded({
  extended: true,
  limit: "100kb"
}));

app.use("/api", rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 100
}));


// Routes
app.get('/', (req: Request, res: Response) => {
  res.json({ message: 'Hello World...' });
});

app.use(errorHandler);


