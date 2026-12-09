import { eventsAsyncSuccessResponseSchema } from "./shared/integrationEventsModels";

export const createIntegrationAlertOutputSchema =
  eventsAsyncSuccessResponseSchema;

export const acknowledgeIntegrationAlertOutputSchema =
  eventsAsyncSuccessResponseSchema;

export const closeIntegrationAlertOutputSchema =
  eventsAsyncSuccessResponseSchema;

export const addIntegrationAlertNoteOutputSchema =
  eventsAsyncSuccessResponseSchema;

export const getIntegrationAlertRequestOutputSchema = {
  type: "object" as const,
  properties: {
    requestId: { type: "string" },
    took: { type: "number" },
    data: {
      type: "object",
      properties: {
        success: { type: "boolean" },
        action: {
          type: "string",
          enum: ["Create", "Acknowledge", "Close", "AddNote"],
        },
        processedAt: { type: "string", format: "date-time" },
        integrationId: { type: "string" },
        isSuccess: { type: "boolean" },
        status: { type: "string" },
        alertId: { type: "string" },
        alias: { type: "string" },
      },
    },
  },
};
