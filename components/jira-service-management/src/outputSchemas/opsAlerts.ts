import { deleteResultSchema } from "./shared/common";
import {
  opsAlertResponseSchema,
  opsSuccessResponseSchema,
} from "./shared/opsModels";

export const listOpsAlertsOutputSchema = {
  type: "object" as const,
  properties: {
    values: { type: "array", items: opsAlertResponseSchema },
    count: { type: "integer" },
    links: {
      type: "object",
      properties: {
        next: { type: "string" },
      },
    },
  },
};

export const createOpsAlertOutputSchema = opsSuccessResponseSchema;

export const getOpsAlertOutputSchema = opsAlertResponseSchema;

export const acknowledgeOpsAlertOutputSchema = opsSuccessResponseSchema;

export const closeOpsAlertOutputSchema = opsSuccessResponseSchema;

export const snoozeOpsAlertOutputSchema = opsSuccessResponseSchema;

export const deleteOpsAlertOutputSchema = deleteResultSchema;
