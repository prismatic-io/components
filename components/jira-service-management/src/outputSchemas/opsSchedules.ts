import { opsScheduleSchema } from "./shared/opsModels";

export const listOpsSchedulesOutputSchema = {
  type: "object" as const,
  properties: {
    values: { type: "array", items: opsScheduleSchema },
    links: {
      type: "object",
      properties: {
        next: { type: "string" },
      },
    },
    _expands: { type: "array", items: { type: "string" } },
  },
};

export const getOpsScheduleOutputSchema = opsScheduleSchema;

export const getOpsOnCallOutputSchema = {
  type: "object" as const,
  properties: {
    onCallParticipants: {
      type: "array",
      items: {
        type: "object",
        properties: {
          id: { type: "string" },
          type: { type: "string" },
          onCallParticipants: { type: "array", items: { type: "object" } },
          forwardedFrom: { type: "object" },
        },
      },
    },
  },
  required: [],
  additionalProperties: true,
};
