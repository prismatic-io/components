import type { pubsub_v1 } from "googleapis";

export const getTopicExamplePayload: { data: pubsub_v1.Schema$Topic } = {
  data: {
    name: "projects/my-gcp-project-123456/topics/order-events",
    labels: {
      environment: "production",
      team: "engineering",
      cost_center: "cc-1234",
    },
    messageStoragePolicy: {
      allowedPersistenceRegions: ["us-east1", "us-west1"],
    },
    kmsKeyName:
      "projects/my-gcp-project-123456/locations/us-east1/keyRings/my-keyring/cryptoKeys/my-key",
    schemaSettings: {
      schema: "projects/my-gcp-project-123456/schemas/order-schema",
      encoding: "JSON",
      firstRevisionId: "1a2b3c4d",
      lastRevisionId: "5e6f7a8b",
    },
    satisfiesPzs: false,
    messageRetentionDuration: "86400s",
  },
};

export const createTopicExamplePayload: {
  data: pubsub_v1.Schema$Topic & { alreadyExisted: boolean };
} = { data: { ...getTopicExamplePayload.data, alreadyExisted: false } };

export const updateTopicExamplePayload: { data: pubsub_v1.Schema$Topic } = getTopicExamplePayload;

export const listTopicsExamplePayload: { data: pubsub_v1.Schema$ListTopicsResponse } = {
  data: {
    topics: [
      {
        name: "projects/my-gcp-project-123456/topics/order-events",
        labels: {
          environment: "production",
          team: "engineering",
        },
        messageStoragePolicy: {
          allowedPersistenceRegions: ["us-east1", "us-west1"],
        },
        satisfiesPzs: false,
      },
      {
        name: "projects/my-gcp-project-123456/topics/user-activity",
        labels: {
          environment: "production",
          team: "analytics",
        },
        messageStoragePolicy: {
          allowedPersistenceRegions: ["us-central1"],
        },
        satisfiesPzs: false,
      },
    ],
    nextPageToken: "CAESGwoKcHJvamVjdHMvMRIMc3Vic2NyaXB0aW9ucw",
  },
};

export const deleteTopicExamplePayload = {
  data: {},
};

export const setTopicIamPolicyExamplePayload: { data: pubsub_v1.Schema$Policy } = {
  data: {
    version: 1,
    bindings: [
      {
        role: "roles/pubsub.publisher",
        members: ["serviceAccount:gmail-api-push@system.gserviceaccount.com"],
      },
    ],
    etag: "BwYGq7hXl8E=",
  },
};

export const topicsExamplePayload = {
  result: [
    {
      label: "projects/my-gcp-project-123456/topics/order-events",
      key: "projects/my-gcp-project-123456/topics/order-events",
    },
    {
      label: "projects/my-gcp-project-123456/topics/user-activity",
      key: "projects/my-gcp-project-123456/topics/user-activity",
    },
  ],
};
