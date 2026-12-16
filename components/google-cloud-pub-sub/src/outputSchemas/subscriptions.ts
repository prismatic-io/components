import { emptyResponseSchema, messageTransformSchema, stringMapSchema } from "./common";

const subscriptionSchema = {
  type: "object" as const,
  properties: {
    name: { type: "string" },
    topic: { type: "string" },
    pushConfig: {
      type: "object",
      properties: {
        pushEndpoint: { type: "string" },
        attributes: stringMapSchema,
        oidcToken: {
          type: "object",
          properties: {
            serviceAccountEmail: { type: "string" },
            audience: { type: "string" },
          },
          required: [],
        },
        pubsubWrapper: { type: "object" },
        noWrapper: {
          type: "object",
          properties: { writeMetadata: { type: "boolean" } },
          required: [],
        },
      },
      required: [],
    },
    bigqueryConfig: {
      type: "object",
      properties: {
        table: { type: "string" },
        useTopicSchema: { type: "boolean" },
        writeMetadata: { type: "boolean" },
        dropUnknownFields: { type: "boolean" },
        state: {
          type: "string",
          enum: [
            "STATE_UNSPECIFIED",
            "ACTIVE",
            "PERMISSION_DENIED",
            "NOT_FOUND",
            "SCHEMA_MISMATCH",
            "IN_TRANSIT_LOCATION_RESTRICTION",
            "VERTEX_AI_LOCATION_RESTRICTION",
          ],
        },
        useTableSchema: { type: "boolean" },
        serviceAccountEmail: { type: "string" },
      },
      required: [],
    },
    cloudStorageConfig: {
      type: "object",
      properties: {
        bucket: { type: "string" },
        filenamePrefix: { type: "string" },
        filenameSuffix: { type: "string" },
        filenameDatetimeFormat: { type: "string" },
        textConfig: { type: "object" },
        avroConfig: {
          type: "object",
          properties: {
            writeMetadata: { type: "boolean" },
            useTopicSchema: { type: "boolean" },
          },
          required: [],
        },
        maxDuration: { type: "string" },
        maxBytes: { type: "string" },
        maxMessages: { type: "string" },
        state: {
          type: "string",
          enum: [
            "STATE_UNSPECIFIED",
            "ACTIVE",
            "PERMISSION_DENIED",
            "NOT_FOUND",
            "IN_TRANSIT_LOCATION_RESTRICTION",
            "SCHEMA_MISMATCH",
            "VERTEX_AI_LOCATION_RESTRICTION",
          ],
        },
        serviceAccountEmail: { type: "string" },
      },
      required: ["bucket"],
    },
    bigtableConfig: {
      type: "object",
      properties: {
        table: { type: "string" },
        appProfileId: { type: "string" },
        serviceAccountEmail: { type: "string" },
        writeMetadata: { type: "boolean" },
        columnFamilyMapping: {
          type: "object",
          properties: {
            rowKeySchema: { type: "object" },
            delimitedKey: {
              type: "object",
              properties: {
                keyFields: { type: "array", items: { type: "string" } },
                delimiter: { type: "string" },
              },
              required: ["keyFields"],
            },
          },
          required: [],
        },
        state: {
          type: "string",
          enum: [
            "STATE_UNSPECIFIED",
            "ACTIVE",
            "NOT_FOUND",
            "APP_PROFILE_MISCONFIGURED",
            "PERMISSION_DENIED",
            "SCHEMA_MISMATCH",
            "IN_TRANSIT_LOCATION_RESTRICTION",
            "VERTEX_AI_LOCATION_RESTRICTION",
          ],
        },
      },
      required: [],
    },
    ackDeadlineSeconds: { type: "integer" },
    retainAckedMessages: { type: "boolean" },
    messageRetentionDuration: { type: "string" },
    labels: stringMapSchema,
    enableMessageOrdering: { type: "boolean" },
    expirationPolicy: {
      type: "object",
      properties: { ttl: { type: "string" } },
      required: [],
    },
    filter: { type: "string" },
    deadLetterPolicy: {
      type: "object",
      properties: {
        deadLetterTopic: { type: "string" },
        maxDeliveryAttempts: { type: "integer" },
      },
      required: [],
    },
    retryPolicy: {
      type: "object",
      properties: {
        minimumBackoff: { type: "string" },
        maximumBackoff: { type: "string" },
      },
      required: [],
    },
    detached: { type: "boolean" },
    enableExactlyOnceDelivery: { type: "boolean" },
    topicMessageRetentionDuration: { type: "string" },
    state: { type: "string", enum: ["STATE_UNSPECIFIED", "ACTIVE", "RESOURCE_ERROR"] },
    analyticsHubSubscriptionInfo: {
      type: "object",
      properties: {
        listing: { type: "string" },
        subscription: { type: "string" },
      },
      required: [],
    },
    messageTransforms: { type: "array", items: messageTransformSchema },
  },
  required: ["name", "topic"],
};

export const createSubscriptionOutputSchema = subscriptionSchema;

export const createWebhookSubscriptionOutputSchema = {
  type: "object" as const,
  properties: {
    ...subscriptionSchema.properties,
    alreadyExisted: { type: "boolean" },
  },
  required: ["name", "topic", "alreadyExisted"],
};

export const getSubscriptionOutputSchema = subscriptionSchema;

export const updateSubscriptionOutputSchema = subscriptionSchema;

export const listSubscriptionsOutputSchema = {
  type: "object" as const,
  properties: {
    subscriptions: { type: "array", items: subscriptionSchema },
    nextPageToken: { type: "string" },
  },
  required: [],
};

export const pullMessagesOutputSchema = {
  type: "object" as const,
  properties: {
    receivedMessages: {
      type: "array",
      items: {
        type: "object",
        properties: {
          ackId: { type: "string" },
          message: {
            type: "object",
            properties: {
              data: { type: "string" },
              attributes: stringMapSchema,
              messageId: { type: "string" },
              publishTime: { type: "string", format: "date-time" },
              orderingKey: { type: "string" },
            },
            required: [],
          },
          deliveryAttempt: { type: "integer" },
        },
        required: [],
      },
    },
  },
  required: [],
};

export const deleteSubscriptionOutputSchema = emptyResponseSchema;

export const updatePushConfigOutputSchema = emptyResponseSchema;
