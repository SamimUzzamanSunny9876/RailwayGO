import type { Request, Response } from "express";
import trainService from "./train.service.ts";

const getAllTrains = async (req: Request, res: Response) => {
  const trains = await trainService.loadAllTrains();
  res.send(trains);
};

const createTrain = async (req: Request, res: Response) => {
  const { trainNumber, trainName } = req.body ?? {};
  if (
    typeof trainNumber !== "string" ||
    !trainNumber.trim() ||
    typeof trainName !== "string" ||
    !trainName.trim()
  ) {
    res.status(400).json({
      error: "trainNumber and trainName are required non-empty strings.",
    });
    return;
  }

  const created = await trainService.createTrain(req.body);
  res.status(201).json(created);
};

export default {
  getAllTrains,
  createTrain,
};
