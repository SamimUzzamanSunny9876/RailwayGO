


export interface ITrainSource {
  sourceType: string;
  sourceRef: string | null;
  isOfficial: boolean;
}

export interface ITrain {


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
