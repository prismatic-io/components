import type { Agent } from "node:https";
import type { createClient as createHttpClient } from "@prismatic-io/spectral/dist/clients/http";

export interface CachedToken {
  token: string;
  expiresAt: number;
}

export interface RequestTarget {
  baseUrl: string;
  hostHeader?: string;
  httpsAgent?: Agent;
}

export interface Session {
  target: RequestTarget;
  token: string;
}

export type ClientRetryConfig = Parameters<
  typeof createHttpClient
>[0]["retryConfig"];

export type RawRequestClientOptions = Pick<
  Parameters<typeof createHttpClient>[0],
  "responseType" | "timeout" | "retryConfig"
>;
