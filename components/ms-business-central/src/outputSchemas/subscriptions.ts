import { deleteResultSchema, odataCollectionProperties, odataEntityAnnotations } from "./common";

const subscriptionShape = {
  type: "object" as const,
  properties: {
    subscriptionId: { type: "string" },
    notificationUrl: { type: "string" },
    resource: { type: "string" },
    timestamp: { type: "integer" },
    userId: { type: "string" },
    lastModifiedDateTime: { type: "string", format: "date-time" },
    clientState: { type: "string" },
    expirationDateTime: { type: "string", format: "date-time" },
    systemCreatedAt: { type: "string", format: "date-time" },
    systemCreatedBy: { type: "string" },
    systemModifiedAt: { type: "string", format: "date-time" },
    systemModifiedBy: { type: "string" },
  },
};

const subscriptionWithEtagSchema = {
  type: "object" as const,
  properties: {
    etag: { type: "string" },
    ...subscriptionShape.properties,
  },
  required: ["subscriptionId"],
};

export const createEventSubscriptionOutputSchema = {
  type: "object" as const,
  properties: {
    "@odata.context": { type: "string" },
    etag: { type: "string" },
    ...subscriptionShape.properties,
  },
  required: ["subscriptionId"],
};

export const updateEventSubscriptionOutputSchema = {
  type: "object" as const,
  properties: { ...odataEntityAnnotations, ...subscriptionShape.properties },
  required: ["subscriptionId"],
};

export const listSubscriptionsOutputSchema = {
  type: "object" as const,
  properties: {
    ...odataCollectionProperties,
    value: { type: "array", items: subscriptionWithEtagSchema },
  },
  required: ["value"],
};

export const deleteSubscriptionOutputSchema = deleteResultSchema;

export const deleteAllInstanceSubscriptionsOutputSchema = {
  type: "object" as const,
  properties: {
    subscriptionsRemoved: { type: "array", items: subscriptionWithEtagSchema },
  },
  required: ["subscriptionsRemoved"],
};
