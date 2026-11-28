import express, { type Express, type Request, type Response } from 'express';
import { errorHandler } from './middlewares/errorHandler.ts';

export const app: Express = express();

app.use(express.json());

// Routes


app.get('/', (req: Request, res: Response) => {
  res.json({ message: 'Hello World...' });
});

app.use(errorHandler);


