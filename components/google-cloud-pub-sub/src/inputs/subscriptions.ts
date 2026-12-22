import { input, structuredObjectInput, util } from "@prismatic-io/spectral";
import { jsonInputClean } from "../util";
import {
  connectionInput,
  fetchAll,
  labels,
  messageRetentionDuration,
  pageSize,
  pageToken,
  projectId,
  topic,
  topicNameOrFullFormat,
  updateMask,
} from "./common";

const subscription = input({
  label: "Subscription",
  type: "string",
  clean: util.types.toString,
  comments:
    "The name of the subscription. Can be either the subscription name (e.g., 'my-subscription') or the full resource path (e.g., 'projects/my-project/subscriptions/my-subscription').",
  required: true,
  example: "my-subscription",
  placeholder: "Enter subscription name",
  dataSource: "subscriptions",
});

const subscriptionsPagination = structuredObjectInput({
  label: "Pagination",
  required: false,
  comments: "Page token and page size to page through results.",
  inputs: {
    pageToken: {
      ...pageToken,
      comments:
        "The value returned by the last ListSubscriptionsResponse; indicates that this is a continuation of a prior subscriptions.list call, and that the system should return the next page of data.",
    },
    pageSize: {
      ...pageSize,
      comments: "Maximum number of subscriptions to return.",
    },
  },
});

const pushConfig = input({
  label: "Push Config",
  type: "code",
  language: "json",
  placeholder: "Enter Push Config JSON",
  comments:
    "Configuration for push delivery. See [PushConfig](https://docs.cloud.google.com/pubsub/docs/reference/rest/v1/projects.subscriptions#PushConfig) for more information.",
  example: JSON.stringify(
    {
      pushEndpoint: "https://example.com/push",
      attributes: {
        "x-goog-version": "v1",
      },
    },
    null,
    2,
  ),
  clean: jsonInputClean,
  required: false,
});

const bigqueryConfig = input({
  label: "BigQuery Config",
  type: "code",
  language: "json",
  placeholder: "Enter BigQuery Config JSON",
  comments:
    "Configuration for BigQuery delivery. See [BigQueryConfig](https://docs.cloud.google.com/pubsub/docs/reference/rest/v1/projects.subscriptions#BigQueryConfig) for more information.",
  example: JSON.stringify(
    {
      table: "projects/my-project/datasets/my_dataset/tables/my_table",
      useTopicSchema: true,
      writeMetadata: true,
      dropUnknownFields: false,
    },
    null,
    2,
  ),
  clean: jsonInputClean,
  required: false,
});

const cloudStorageConfig = input({
  label: "Cloud Storage Config",
  type: "code",
  language: "json",
  placeholder: "Enter Cloud Storage Config JSON",
  comments:
    "Configuration for Cloud Storage delivery. See [CloudStorageConfig](https://docs.cloud.google.com/pubsub/docs/reference/rest/v1/projects.subscriptions#CloudStorageConfig) for more information. The maxDuration value must not exceed Ack Deadline Seconds.",
  example: JSON.stringify(
    {
      bucket: "my-bucket",
      filenamePrefix: "pubsub-messages/",
      filenameSuffix: ".json",
      maxDuration: "300s",
      maxBytes: 10000000,
    },
    null,
    2,
  ),
  clean: jsonInputClean,
  required: false,
});

const ackDeadlineSeconds = input({
  label: "Ack Deadline Seconds",
  type: "string",
  clean: util.types.toInt,
  comments:
    "The time (in seconds) Pub/Sub waits for acknowledgment before resending the message. Must be between 10 and 600 seconds. Default is 10 seconds if not specified.",
  required: false,
  example: "60",
  placeholder: "Enter acknowledgment deadline in seconds",
});

const retainAckedMessages = input({
  label: "Retain Acked Messages",
  type: "boolean",
  clean: util.types.toBool,
  comments:
    "When true, acknowledged messages are retained in the subscription's backlog until they fall outside the messageRetentionDuration window. Required for seeking to past timestamps.",
  required: false,
  default: "false",
});

const enableMessageOrdering = input({
  label: "Enable Message Ordering",
  type: "boolean",
  clean: util.types.toBool,
  comments:
    "When true, messages with the same orderingKey are delivered to subscribers in the order they are received by Pub/Sub.",
  required: false,
  default: "false",
});

const expirationPolicy = input({
  label: "Expiration Policy",
  type: "code",
  language: "json",
  placeholder: "Enter Expiration Policy JSON",
  comments:
    "Policy specifying when the subscription expires. Default TTL is 31 days if not set. See [ExpirationPolicy](https://docs.cloud.google.com/pubsub/docs/reference/rest/v1/projects.subscriptions#ExpirationPolicy) for more information.",
  example: JSON.stringify(
    {
      ttl: "2678400s",
    },
    null,
    2,
  ),
  clean: jsonInputClean,
  required: false,
});

const filter = input({
  label: "Filter",
  type: "string",
  clean: util.types.toString,
  comments:
    "A filter expression to select which messages are delivered. See [Filtering Messages](https://docs.cloud.google.com/pubsub/docs/subscription-message-filter) for syntax.",
  required: false,
  example: 'attributes.environment = "production"',
  placeholder: "Enter filter expression",
});

const deadLetterPolicy = input({
  label: "Dead Letter Policy",
  type: "code",
  language: "json",
  placeholder: "Enter Dead Letter Policy JSON",
  comments:
    "Policy for dead lettering undeliverable messages. See [Dead Letter Topics](https://docs.cloud.google.com/pubsub/docs/dead-letter-topics) for more information.",
  example: JSON.stringify(
    {
      deadLetterTopic: "projects/my-project/topics/dead-letter-topic",
      maxDeliveryAttempts: 5,
    },
    null,
    2,
  ),
  clean: jsonInputClean,
  required: false,
});

const retryPolicy = input({
  label: "Retry Policy",
  type: "code",
  language: "json",
  placeholder: "Enter Retry Policy JSON",
  comments:
    "Policy for retrying message delivery. See [RetryPolicy](https://docs.cloud.google.com/pubsub/docs/reference/rest/v1/projects.subscriptions#RetryPolicy) for more information.",
  example: JSON.stringify(
    {
      minimumBackoff: "10s",
      maximumBackoff: "600s",
    },
    null,
    2,
  ),
  clean: jsonInputClean,
  required: false,
});

const detached = input({
  label: "Detached",
  type: "boolean",
  clean: util.types.toBool,
  comments:
    "When true, the subscription is detached from its topic and will not receive messages or retain backlog.",
  required: false,
  default: "false",
});

const enableExactlyOnceDelivery = input({
  label: "Enable Exactly Once Delivery",
  type: "boolean",
  clean: util.types.toBool,
  comments:
    "When true, Pub/Sub guarantees exactly-once delivery semantics for messages on this subscription.",
  required: false,
  default: "false",
});

const pushEndpoint = input({
  label: "Push Endpoint",
  type: "string",
  clean: util.types.toString,
  comments: "The URL endpoint to which messages should be pushed.",
  required: false,
  example: "https://example.com/webhook/pubsub",
  placeholder: "Enter push endpoint URL",
});

const attributes = input({
  label: "Attributes",
  type: "code",
  language: "json",
  placeholder: "Enter Attributes JSON",
  comments:
    "Endpoint configuration attributes for message delivery. The x-goog-version attribute controls the push message format. See [Push Delivery](https://docs.cloud.google.com/pubsub/docs/push) for more information.",
  example: JSON.stringify(
    {
      "x-goog-version": "v1",
    },
    null,
    2,
  ),
  clean: jsonInputClean,
  required: false,
});

const oidcToken = input({
  label: "OIDC Token",
  type: "code",
  language: "json",
  placeholder: "Enter OIDC Token JSON",
  comments:
    "Configuration for generating an OIDC JWT token as an Authorization header for push requests. See [Authentication](https://docs.cloud.google.com/pubsub/docs/push#authentication) for more information.",
  example: JSON.stringify(
    {
      serviceAccountEmail: "my-service-account@my-project.iam.gserviceaccount.com",
      audience: "https://example.com",
    },
    null,
    2,
  ),
  clean: jsonInputClean,
  required: false,
});

const returnImmediately = input({
  label: "Return Immediately",
  type: "boolean",
  clean: util.types.toBool,
  comments:
    "When true, the system responds immediately even if no messages are available. **Warning:** Setting this to true adversely impacts performance and is discouraged.",
  required: false,
  default: "false",
});

const maxMessages = input({
  label: "Max Messages",
  type: "string",
  clean: util.types.toInt,
  comments:
    "The maximum number of messages to return. Must be a positive integer. Pub/Sub may return fewer messages than specified.",
  required: true,
  example: "100",
  placeholder: "Enter maximum number of messages",
});

const subscriptionNameOrFullFormat = input({
  label: "Subscription Name or Full Format",
  type: "string",
  clean: util.types.toBool,
  comments:
    "Select whether the subscription input is a full resource path (e.g., 'projects/my-project/subscriptions/my-subscription') or just the subscription name (e.g., 'my-subscription').",
  model: [
    {
      label: "Full Format (projects/projectId/subscriptions/subscriptionName)",
      value: "true",
    },
    {
      label: "Subscription Name Only",
      value: "false",
    },
  ],
  required: true,
  placeholder: "Select subscription format",
});

const webhookUrl = input({
  label: "Webhook URL",
  type: "string",
  required: true,
  comments:
    "The URL endpoint to which messages are sent. This is typically the webhook URL of a sibling flow.",
  clean: util.types.toString,
  example: "https://your-webhook-endpoint.com/webhook/abc123",
  placeholder: "Enter webhook URL",
});

const pushConfiguration = structuredObjectInput({
  label: "Push Configuration",
  required: false,
  comments: "Endpoint, attributes, and OIDC token settings for push delivery.",
  inputs: { pushEndpoint, attributes, oidcToken },
});

const subscriptionAdditionalFields = structuredObjectInput({
  label: "Additional Fields",
  required: false,
  comments:
    "Additional optional fields: includes Push Config, BigQuery Config, Cloud Storage Config, Ack Deadline Seconds, Retain Acked Messages, Message Retention Duration, Labels, Enable Message Ordering, Expiration Policy, Filter, Dead Letter Policy, Retry Policy, Detached, and Enable Exactly Once Delivery.",
  inputs: {
    pushConfig,
    bigqueryConfig,
    cloudStorageConfig,
    ackDeadlineSeconds,
    retainAckedMessages,
    messageRetentionDuration,
    labels,
    enableMessageOrdering,
    expirationPolicy,
    filter,
    deadLetterPolicy,
    retryPolicy,
    detached,
    enableExactlyOnceDelivery,
  },
});

export const createSubscriptionInputs = {
  connectionInput,
  projectId,
  subscription: {
    ...subscription,
    comments: "The name of the subscription to create.",
  },
  topic: {
    ...topic,
    comments:
      "The name of the topic from which this subscription is receiving messages. The value of this field will be _deleted-topic_ if the topic has been deleted.",
  },
  topicNameOrFullFormat,
  additionalFields: subscriptionAdditionalFields,
};

export const createWebhookSubscriptionInputs = {
  connectionInput,
  projectId,
  subscription: {
    ...subscription,
    label: "Subscription Name",
    comments: "The name of the subscription to create.",
    example: "ASubscriptionName",
  },
  topic,
  topicNameOrFullFormat,
  webhookUrl,
};

export const updateSubscriptionInputs = {
  connectionInput,
  projectId,
  subscription,
  topic: {
    ...topic,
    comments:
      "The name of the topic from which this subscription is receiving messages. The value of this field will be _deleted-topic_ if the topic has been deleted.",
  },
  topicNameOrFullFormat: {
    ...topicNameOrFullFormat,
    required: false,
    default: "false",
  },
  subscriptionNameOrFullFormat,
  updateMask,
  additionalFields: subscriptionAdditionalFields,
};

export const getSubscriptionInputs = {
  connectionInput,
  projectId,
  subscription,
  subscriptionNameOrFullFormat,
};

export const listSubscriptionsInputs = {
  connectionInput,
  projectId,
  fetchAll,
  pagination: subscriptionsPagination,
};

export const deleteSubscriptionInputs = {
  connectionInput,
  projectId,
  subscription,
  subscriptionNameOrFullFormat,
};

export const updatePushConfigInputs = {
  connectionInput,
  projectId,
  subscription,
  subscriptionNameOrFullFormat,
  pushConfiguration,
};

export const pullMessagesInputs = {
  connectionInput,
  projectId,
  subscription,
  subscriptionNameOrFullFormat,
  maxMessages,
  returnImmediately,
};
