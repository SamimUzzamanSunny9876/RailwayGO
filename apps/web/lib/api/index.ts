const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000"

export class ApiError extends Error {
  status: number

  constructor(message: string, status: number) {
    super(message)
    this.name = "ApiError"
    this.status = status
  }
}

export async function apiFetch<T>(
  path: string,
  init?: RequestInit
): Promise<T> {
  const url = path.startsWith("http") ? path : `${API_BASE_URL}${path}`
  const response = await fetch(url, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...init?.headers,
    },
    credentials: "include",
  })

  if (!response.ok) {
    const text = await response.text().catch(() => response.statusText)
    throw new ApiError(text || `Request failed with ${response.status}`, response.status)
  }

  return (await response.json()) as T
}

export interface TrainRecord {
  _id: string
  trainKey: string
  trainNumber: string | null
  trainName: string | null
  operatorName: string | null
  routeSummary: Record<string, unknown> | null
  classConfig: Record<string, unknown>[] | null
  scheduleSummary: Record<string, unknown> | null
  status: string
  createdAt: string
  updatedAt: string
}

export interface CreateTrainInput {
  trainNumber: string
  trainName: string
  operatorName?: string
  routeSummary?: {
    origin?: string
    destination?: string
  }
  scheduleSummary?: {
    departure?: string
    arrival?: string
  }
  status?: string
}

export async function fetchTrains<T = TrainRecord[]>(): Promise<T> {
  return apiFetch<T>("/api/trains")
}

export async function createTrain(
  data: CreateTrainInput
): Promise<TrainRecord> {
  return apiFetch<TrainRecord>("/api/trains", {
    method: "POST",
    body: JSON.stringify(data),
  })
}

export async function fetchAvailability<T = unknown>(params?: {
  trainId?: string
  date?: string
}): Promise<T> {
  const searchParams = new URLSearchParams()
  if (params?.trainId) searchParams.set("trainId", params.trainId)
  if (params?.date) searchParams.set("date", params.date)
  const query = searchParams.toString()
  return apiFetch<T>(`/api/availability${query ? `?${query}` : ""}`)
}

export async function fetchPayments<T = unknown[]>(): Promise<T> {
  return apiFetch<T>("/api/payments")
}
