import { emptyResponseSchema, messageTransformSchema, stringMapSchema } from "./common";

const topicSchema = {
  type: "object" as const,
  properties: {
    name: { type: "string" },
    labels: stringMapSchema,
    messageStoragePolicy: {
      type: "object",
      properties: {
        allowedPersistenceRegions: { type: "array", items: { type: "string" } },
        enforceInTransit: { type: "boolean" },
      },
      required: [],
    },
    kmsKeyName: { type: "string" },
    schemaSettings: {
      type: "object",
      properties: {
        schema: { type: "string" },
        encoding: { type: "string", enum: ["ENCODING_UNSPECIFIED", "JSON", "BINARY"] },
        firstRevisionId: { type: "string" },
        lastRevisionId: { type: "string" },
      },
      required: ["schema"],
    },
    satisfiesPzs: { type: "boolean" },
    messageRetentionDuration: { type: "string" },
    state: { type: "string", enum: ["STATE_UNSPECIFIED", "ACTIVE", "INGESTION_RESOURCE_ERROR"] },
    ingestionDataSourceSettings: {
      type: "object",
      properties: {
        awsKinesis: {
          type: "object",
          properties: {
            state: {
              type: "string",
              enum: [
                "STATE_UNSPECIFIED",
                "ACTIVE",
                "KINESIS_PERMISSION_DENIED",
                "PUBLISH_PERMISSION_DENIED",
                "STREAM_NOT_FOUND",
                "CONSUMER_NOT_FOUND",
                "CONFLICTING_REGION_CONSTRAINTS",
              ],
            },
            streamArn: { type: "string" },
            consumerArn: { type: "string" },
            awsRoleArn: { type: "string" },
            gcpServiceAccount: { type: "string" },
          },
          required: ["streamArn", "consumerArn", "awsRoleArn", "gcpServiceAccount"],
        },
        cloudStorage: {
          type: "object",
          properties: {
            state: {
              type: "string",
              enum: [
                "STATE_UNSPECIFIED",
                "ACTIVE",
                "CLOUD_STORAGE_PERMISSION_DENIED",
                "PUBLISH_PERMISSION_DENIED",
                "BUCKET_NOT_FOUND",
                "TOO_MANY_OBJECTS",
                "CONFLICTING_REGION_CONSTRAINTS",
              ],
            },
            bucket: { type: "string" },
            textFormat: {
              type: "object",
              properties: { delimiter: { type: "string" } },
              required: [],
            },
            avroFormat: { type: "object" },
            pubsubAvroFormat: { type: "object" },
            minimumObjectCreateTime: { type: "string", format: "date-time" },
            matchGlob: { type: "string" },
          },
          required: [],
        },
        azureEventHubs: {
          type: "object",
          properties: {
            state: {
              type: "string",
              enum: [
                "STATE_UNSPECIFIED",
                "ACTIVE",
                "EVENT_HUBS_PERMISSION_DENIED",
                "PUBLISH_PERMISSION_DENIED",
                "NAMESPACE_NOT_FOUND",
                "EVENT_HUB_NOT_FOUND",
                "SUBSCRIPTION_NOT_FOUND",
                "RESOURCE_GROUP_NOT_FOUND",
                "CONFLICTING_REGION_CONSTRAINTS",
              ],
            },
            resourceGroup: { type: "string" },
            namespace: { type: "string" },
            eventHub: { type: "string" },
            clientId: { type: "string" },
            tenantId: { type: "string" },
            subscriptionId: { type: "string" },
            gcpServiceAccount: { type: "string" },
          },
          required: [],
        },
        awsMsk: {
          type: "object",
          properties: {
            state: {
              type: "string",
              enum: [
                "STATE_UNSPECIFIED",
                "ACTIVE",
                "MSK_PERMISSION_DENIED",
                "PUBLISH_PERMISSION_DENIED",
                "CLUSTER_NOT_FOUND",
                "TOPIC_NOT_FOUND",
                "CONFLICTING_REGION_CONSTRAINTS",
              ],
            },
            clusterArn: { type: "string" },
            topic: { type: "string" },
            awsRoleArn: { type: "string" },
            gcpServiceAccount: { type: "string" },
          },
          required: ["clusterArn", "topic", "awsRoleArn", "gcpServiceAccount"],
        },
        confluentCloud: {
          type: "object",
          properties: {
            state: {
              type: "string",
              enum: [
                "STATE_UNSPECIFIED",
                "ACTIVE",
                "CONFLUENT_CLOUD_PERMISSION_DENIED",
                "PUBLISH_PERMISSION_DENIED",
                "UNREACHABLE_BOOTSTRAP_SERVER",
                "CLUSTER_NOT_FOUND",
                "TOPIC_NOT_FOUND",
                "CONFLICTING_REGION_CONSTRAINTS",
              ],
            },
            bootstrapServer: { type: "string" },
            clusterId: { type: "string" },
            topic: { type: "string" },
            identityPoolId: { type: "string" },
            gcpServiceAccount: { type: "string" },
          },
          required: [
            "bootstrapServer",
            "clusterId",
            "topic",
            "identityPoolId",
            "gcpServiceAccount",
          ],
        },
        platformLogsSettings: {
          type: "object",
          properties: {
            severity: {
              type: "string",
              enum: ["SEVERITY_UNSPECIFIED", "DISABLED", "DEBUG", "INFO", "WARNING", "ERROR"],
            },
          },
          required: [],
        },
      },
      required: [],
    },
    messageTransforms: { type: "array", items: messageTransformSchema },
  },
  required: ["name"],
};

export const createTopicOutputSchema = {
  type: "object" as const,
  properties: {
    ...topicSchema.properties,
    alreadyExisted: { type: "boolean" },
  },
  required: ["name", "alreadyExisted"],
};

export const getTopicOutputSchema = topicSchema;

export const updateTopicOutputSchema = topicSchema;

export const listTopicsOutputSchema = {
  type: "object" as const,
  properties: {
    topics: { type: "array", items: topicSchema },
    nextPageToken: { type: "string" },
  },
  required: [],
};

export const deleteTopicOutputSchema = emptyResponseSchema;
