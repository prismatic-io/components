import { input, structuredObjectInput, util } from "@prismatic-io/spectral";
import { jsonInputClean } from "../util";
import {
  connectionInput,
  fetchAll,
  labels,
  messageRetentionDuration,
  pagination,
  projectId,
  topic,
  topicNameOrFullFormat,
  updateMask,
} from "./common";

const satisfiesPzs = input({
  label: "Satisfies PZS",
  type: "boolean",
  clean: util.types.toBool,
  comments:
    "When true, indicates the topic satisfies physical zone separation. This is an output-only field reserved for future use.",
  required: false,
  default: "false",
});

const messageStoragePolicy = input({
  label: "Message Storage Policy",
  type: "code",
  language: "json",
  placeholder: "Enter Message Storage Policy JSON",
  comments:
    "Policy constraining the Google Cloud regions where messages may be stored. See [Message Storage Policy](https://docs.cloud.google.com/pubsub/docs/reference/rest/v1/projects.topics#MessageStoragePolicy) for more information.",
  example: JSON.stringify(
    {
      allowedPersistenceRegions: ["us-east1", "us-west1", "europe-west1"],
    },
    null,
    2,
  ),
  clean: jsonInputClean,
  required: false,
});

const kmsKeyName = input({
  label: "KMS Key Name",
  type: "string",
  clean: util.types.toString,
  comments:
    "The resource name of the Cloud KMS CryptoKey used to protect access to messages published on this topic. See [Customer-Managed Encryption Keys](https://docs.cloud.google.com/pubsub/docs/encryption) for more information.",
  required: false,
  example: "projects/my-project/locations/us-east1/keyRings/my-keyring/cryptoKeys/my-key",
  placeholder: "Enter KMS key resource name",
});

const schemaSettings = input({
  label: "Schema Settings",
  type: "code",
  language: "json",
  placeholder: "Enter Schema Settings JSON",
  comments:
    "Settings for validating messages against a schema. See [Schema Settings](https://docs.cloud.google.com/pubsub/docs/reference/rest/v1/projects.topics#SchemaSettings) for more information.",
  example: JSON.stringify(
    {
      schema: "projects/my-project/schemas/my-schema",
      encoding: "JSON",
      firstRevisionId: "1a2b3c4d",
      lastRevisionId: "5e6f7g8h",
    },
    null,
    2,
  ),
  clean: jsonInputClean,
  required: false,
});

const topicAdditionalFields = structuredObjectInput({
  label: "Additional Fields",
  required: false,
  comments:
    "Additional optional fields: includes Labels, Message Storage Policy, KMS Key Name, Schema Settings, Satisfies PZS, and Message Retention Duration.",
  inputs: {
    labels,
    messageStoragePolicy,
    kmsKeyName,
    schemaSettings,
    satisfiesPzs,
    messageRetentionDuration,
  },
});

export const createTopicInputs = {
  connectionInput,
  projectId,
  topic: {
    ...topic,
    comments:
      "The ID of the topic to create, such as 'my-topic'. The project ID is prepended automatically.",
  },
  additionalFields: topicAdditionalFields,
};

export const updateTopicInputs = {
  connectionInput,
  projectId,
  topic,
  topicNameOrFullFormat,
  updateMask,
  additionalFields: topicAdditionalFields,
};

export const getTopicInputs = {
  connectionInput,
  projectId,
  topic,
  topicNameOrFullFormat,
};

export const listTopicsInputs = {
  connectionInput,
  projectId,
  fetchAll,
  pagination,
};

export const deleteTopicInputs = {
  connectionInput,
  projectId,
  topic,
  topicNameOrFullFormat,
};

export const setTopicIamPolicyInputs = {
  connectionInput,
  topic: {
    ...topic,
    comments: "The full name of the topic to set the IAM policy for.",
    dataSource: undefined,
    example: "projects/my-project/topics/my-topic",
  },
};
