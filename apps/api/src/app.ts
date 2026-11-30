import express, { type Express, type Request, type Response } from 'express';
import { availabilityRouter } from './modules/availability/availability.route.ts';

 const app: Express = express();

 app.use('/api/availability', availabilityRouter)

app.get('/', (req: Request, res: Response) => {
  res.send('Hello RailwayGO!');
});

export default app;
