import axios from "axios";
import type { ContactPayload } from "@/lib/validation";

export interface ContactApiResponse {
  ok: boolean;
  mode: "smtp" | "preview";
  message: string;
  messageId?: string;
}

export interface HealthApiResponse {
  status: "ok";
  timestamp: string;
  uptimeSeconds: number;
  smtpConfigured: boolean;
}

export const apiClient = axios.create({
  baseURL: "/api",
  timeout: 15000,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

export async function sendContactMessage(
  payload: ContactPayload,
  signal?: AbortSignal
): Promise<ContactApiResponse> {
  const response = await apiClient.post<ContactApiResponse>("/contact", payload, {
    signal,
  });
  return response.data;
}

export async function fetchHealthStatus(signal?: AbortSignal): Promise<HealthApiResponse> {
  const response = await apiClient.get<HealthApiResponse>("/health", {
    signal,
  });
  return response.data;
}

export async function downloadResumePdf(signal?: AbortSignal): Promise<Blob> {
  const response = await apiClient.get<Blob>("/resume", {
    responseType: "blob",
    signal,
  });
  return response.data;
}

export function getApiErrorMessage(error: unknown): string {
  if (axios.isAxiosError<{ message?: string; error?: string }>(error)) {
    if (error.code === "ERR_CANCELED") {
      return "Request was canceled.";
    }
    return (
      error.response?.data?.message ||
      error.response?.data?.error ||
      error.message ||
      "Unable to reach the server."
    );
  }
  if (error instanceof Error) {
    return error.message;
  }
  return "An unexpected error occurred.";
}
