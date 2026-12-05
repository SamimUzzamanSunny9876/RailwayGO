import { db } from "../../config/db.ts";



export interface ITrainSource {
  sourceType: string;
  sourceRef: string | null;
  isOfficial: boolean;
}

export interface ITrain {

  _id: string;
  trainKey: string;
  trainNumber: string | null;
  trainName: string | null;
  operatorName: string | null;

  routeSummary: Record<string, unknown> | null;
  classConfig: Record<string, unknown>[] | null;
  scheduleSummary: Record<string, unknown> | null;

  status: string;
  source: ITrainSource;

  createdAt: string;
  updatedAt: string;
}

export const trainCollection = db.collection<ITrain>("trains")
