import { z } from "zod";

// Prediction response from WebSocket
export const predictionResponseSchema = z.object({
  status: z.enum(["ok", "pending", "error"]),
  label: z.string().optional(),
  confidence: z.number().min(0).max(1).optional(),
  error: z.string().optional(),
  timestamp: z.string().optional(),
});

export type PredictionResponse = z.infer<typeof predictionResponseSchema>;

// Log entry from backend
export const logEntrySchema = z.object({
  id: z.string(),
  label: z.string(),
  confidence: z.number(),
  timestamp: z.string(),
});

export type LogEntry = z.infer<typeof logEntrySchema>;

// Backend status response
export const backendStatusSchema = z.object({
  status: z.string(),
  message: z.string().optional(),
  version: z.string().optional(),
});

export type BackendStatus = z.infer<typeof backendStatusSchema>;
