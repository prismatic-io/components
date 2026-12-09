export const opsAlertResponseSchema = {
  type: "object" as const,
  properties: {
    id: { type: "string" },
    tinyId: { type: "string" },
    createdAt: { type: "string", format: "date-time" },
    updatedAt: { type: "string", format: "date-time" },
    message: { type: "string" },
    entity: { type: "string" },
    source: { type: "string" },
    status: {
      type: "string",
      enum: ["open", "acked", "resolved", "snoozed", "closed"],
    },
    alias: { type: "string" },
    tags: { type: "array", items: { type: "string" } },
    extraProperties: {
      type: "object",
      additionalProperties: { type: "string" },
    },
    description: { type: "string" },
    acknowledged: { type: "boolean" },
    ackTime: { type: "string", format: "date-time" },
    closeTime: { type: "string", format: "date-time" },
    count: { type: "integer" },
    owner: { type: "string" },
    snoozed: { type: "boolean" },
    snoozedUntil: { type: "string", format: "date-time" },
    lastOccuredAt: { type: "string", format: "date-time" },
    integrationType: { type: "string" },
    integrationName: { type: "string" },
    priority: { type: "string", enum: ["P1", "P2", "P3", "P4", "P5"] },
    responders: {
      type: "array",
      items: {
        type: "object",
        properties: {
          id: { type: "string" },
          type: {
            type: "string",
            enum: ["team", "user", "escalation", "schedule"],
          },
        },
      },
    },
    actions: { type: "array", items: { type: "string" } },
    seen: { type: "boolean" },
  },
};

export const opsSuccessResponseSchema = {
  type: "object" as const,
  properties: {
    result: { type: "string" },
    requestId: { type: "string" },
    took: { type: "number" },
  },
};

export const opsScheduleSchema = {
  type: "object" as const,
  properties: {
    id: { type: "string" },
    name: { type: "string" },
    description: { type: "string" },
    timezone: { type: "string" },
    enabled: { type: "boolean" },
    teamId: { type: "string" },
    rotations: {
      type: "array",
      items: {
        type: "object",
        properties: {
          id: { type: "string" },
          name: { type: "string" },
          startDate: { type: "string", format: "date-time" },
          endDate: { type: "string", format: "date-time" },
          type: { type: "string", enum: ["daily", "weekly", "hourly"] },
          length: { type: "integer" },
          participants: {
            type: "array",
            items: {
              type: "object",
              properties: {
                type: {
                  type: "string",
                  enum: ["user", "team", "escalation", "noone"],
                },
                id: { type: "string" },
              },
              required: ["type"],
            },
          },
          timeRestriction: {
            type: "object",
            properties: {
              type: { type: "string" },
              restriction: {
                type: "object",
                properties: {
                  startHour: { type: "integer" },
                  endHour: { type: "integer" },
                  startMin: { type: "integer" },
                  endMin: { type: "integer" },
                },
              },
              restrictions: {
                type: "array",
                items: {
                  type: "object",
                  properties: {
                    startDay: {
                      type: "string",
                      enum: [
                        "monday",
                        "tuesday",
                        "wednesday",
                        "thursday",
                        "friday",
                        "saturday",
                        "sunday",
                      ],
                    },
                    endDay: {
                      type: "string",
                      enum: [
                        "monday",
                        "tuesday",
                        "wednesday",
                        "thursday",
                        "friday",
                        "saturday",
                        "sunday",
                      ],
                    },
                    startHour: { type: "integer" },
                    endHour: { type: "integer" },
                    startMin: { type: "integer" },
                    endMin: { type: "integer" },
                  },
                },
              },
            },
          },
        },
      },
    },
  },
};
