import { Router } from "express";
import { availabiltiyRouter } from "../modules/availability/availability/availability.routes.ts";
import { trainRouter } from "../modules/train/train.routes.ts";


export const router = Router();

router.use('/api/availability', availabiltiyRouter);
router.use('/api/train', trainRouter)