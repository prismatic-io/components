import { input, structuredObjectInput, util } from "@prismatic-io/spectral";
import { jsonInputClean } from "../util";

export const connectionInput = input({
  label: "Connection",
  type: "connection",
  required: true,
  comments: "The connection to use for authenticating requests to Google Cloud Pub/Sub.",
});

export const projectId = input({
  label: "Project ID",
  type: "string",
  clean: util.types.toString,
  comments: "The Google Cloud project ID containing the Pub/Sub resources.",
  required: true,
  example: "my-gcp-project-123456",
  placeholder: "Enter project ID",
});

export const topic = input({
  label: "Topic",
  type: "string",
  clean: util.types.toString,
  comments:
    "The name of the topic. Can be either the topic name (e.g., 'my-topic') or the full resource path (e.g., 'projects/my-project/topics/my-topic').",
  required: true,
  example: "my-topic",
  placeholder: "Enter topic name",
  dataSource: "topics",
});

export const pageToken = input({
  label: "Page Token",
  type: "string",
  clean: util.types.toString,
  comments: "The page token returned by a previous list call to request the next page of results.",
  required: false,
  example: "DBsPVgscdHRpdWhSGwQLQVd-",
  placeholder: "Enter page token",
});

export const pageSize = input({
  label: "Page Size",
  type: "string",
  clean: util.types.toInt,
  comments: "The maximum number of results to return per page.",
  required: false,
  example: "100",
  placeholder: "Enter page size",
});

export const pagination = structuredObjectInput({
  label: "Pagination",
  required: false,
  comments: "Page token and page size to page through results.",
  inputs: { pageToken, pageSize },
});

export const labels = input({
  label: "Labels",
  type: "code",
  language: "json",
  placeholder: "Enter Labels JSON",
  comments:
    "Labels to organize and group resources. See [Creating and Updating Labels](https://docs.cloud.google.com/pubsub/docs/labels) for more information.",
  example: JSON.stringify(
    {
      environment: "production",
      team: "engineering",
      cost_center: "cc-1234",
    },
    null,
    2,
  ),
  clean: jsonInputClean,
  required: false,
});

export const messageRetentionDuration = input({
  label: "Message Retention Duration",
  type: "string",
  clean: util.types.toString,
  comments:
    "The minimum duration to retain a message after publication. Must be between 10 minutes (600s) and 31 days (2678400s). Format: duration in seconds with up to nine fractional digits, ending with 's' (e.g., '3600s' for 1 hour).",
  required: false,
  example: "86400s",
  placeholder: "Enter duration (e.g., 86400s)",
});

export const updateMask = input({
  label: "Update Mask",
  type: "string",
  clean: util.types.toString,
  comments:
    "Comma-separated list of field paths to update. See [Field Masks](https://docs.cloud.google.com/pubsub/docs/reference/rest/v1/projects.topics/patch#request-body) for more information.",
  required: true,
  example: "labels,messageRetentionDuration",
  placeholder: "Enter comma-separated field paths",
});

export const topicNameOrFullFormat = input({
  label: "Topic Name or Full Format",
  type: "string",
  clean: util.types.toBool,
  comments:
    "Select whether the topic input is a full resource path (e.g., 'projects/my-project/topics/my-topic') or just the topic name (e.g., 'my-topic').",
  model: [
    {
      label: "Full Format (projects/projectId/topics/topicName)",
      value: "true",
    },
    {
      label: "Topic Name Only",
      value: "false",
    },
  ],
  required: true,
  placeholder: "Select topic format",
});

export const fetchAll = input({
  label: "Fetch All",
  type: "boolean",
  clean: util.types.toBool,
  comments: "When true, automatically fetches all pages of results using pagination.",
  default: "false",
});
