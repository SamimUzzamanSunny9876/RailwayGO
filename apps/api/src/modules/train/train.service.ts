import { randomUUID } from "node:crypto";
import { trainCollection, type ITrain, type ITrainSource } from "./train.model.ts";

export interface CreateTrainInput {
  trainNumber: string;
  trainName: string;
  operatorName?: string | null;
  routeSummary?: Record<string, unknown> | null;
  classConfig?: Record<string, unknown>[] | null;
  scheduleSummary?: Record<string, unknown> | null;
  status?: string;
  source?: Partial<ITrainSource>;
}

const loadAllTrains = async (): Promise<ITrain[]> => {
  const cursor = trainCollection.find();
  return await cursor.toArray();
};

const createTrain = async (input: CreateTrainInput): Promise<ITrain> => {
  const now = new Date().toISOString();
  const normalizedNumber = input.trainNumber.trim();
  const normalizedName = input.trainName.trim();
  const trainKey = `${normalizedNumber}-${normalizedName}`
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

  const newTrain: ITrain = {
    _id: randomUUID(),
    trainKey: trainKey || randomUUID(),
    trainNumber: normalizedNumber,
    trainName: normalizedName,
    operatorName: input.operatorName?.trim() || null,
    routeSummary: input.routeSummary ?? null,
    classConfig: input.classConfig ?? null,
    scheduleSummary: input.scheduleSummary ?? null,
    status: input.status?.trim() || "active",
    source: {
      sourceType: input.source?.sourceType ?? "manual",
      sourceRef: input.source?.sourceRef ?? null,
      isOfficial: input.source?.isOfficial ?? false,
    },
    createdAt: now,
    updatedAt: now,
  };

  await trainCollection.insertOne(newTrain);
  return newTrain;
};

export default {
  loadAllTrains,
  createTrain,
};
