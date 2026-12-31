export const pageInfoSchema = {
  type: "object" as const,
  properties: {
    hasNextPage: { type: "boolean" as const },
    endCursor: { type: ["string", "null"] },
  },
};

export const userErrorSchema = {
  type: "object" as const,
  properties: {
    field: { type: ["array", "null"], items: { type: "string" as const } },
    message: { type: "string" as const },
  },
};

export const userErrorsArraySchema = {
  type: "array" as const,
  items: userErrorSchema,
};

export const moneyV2Schema = {
  type: "object" as const,
  properties: {
    amount: { type: "string" as const },
    currencyCode: { type: "string" as const },
  },
};

export const countSchema = {
  type: "object" as const,
  properties: {
    count: { type: "number" as const },
  },
};
