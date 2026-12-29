import { falconEnvelope } from "./common";

const scriptArgumentSchema = {
  type: "object" as const,
  properties: {
    arg_name: { type: "string" as const },
    arg_type: { type: "string" as const },
    command_level: { type: "string" as const },
    created_at: { type: "string" as const, format: "date-time" },
    data_type: { type: "string" as const },
    default_value: { type: "string" as const },
    description: { type: "string" as const },
    encoding: { type: "string" as const },
    id: { type: "integer" as const },
    options: { type: "array" as const, items: { type: "string" as const } },
    required: { type: "boolean" as const },
    requires_value: { type: "boolean" as const },
    script_id: { type: "integer" as const },
    sequence: { type: "integer" as const },
    updated_at: { type: "string" as const, format: "date-time" },
  },
  required: [
    "arg_name",
    "arg_type",
    "command_level",
    "created_at",
    "data_type",
    "default_value",
    "description",
    "encoding",
    "id",
    "options",
    "required",
    "requires_value",
    "script_id",
    "sequence",
    "updated_at",
  ],
};

const scriptHelpProperties = {
  args: { type: "array" as const, items: scriptArgumentSchema },
  command: { type: "string" as const },
  description: { type: "string" as const },
  examples: { type: "string" as const },
  internal_only: { type: "boolean" as const },
  runnable: { type: "boolean" as const },
};

const scriptHelpRequired = [
  "args",
  "command",
  "description",
  "examples",
  "internal_only",
  "runnable",
  "sub_commands",
];

const scriptHelpSchema = {
  type: "object" as const,
  properties: {
    ...scriptHelpProperties,
    sub_commands: {
      type: "array" as const,
      items: {
        type: "object" as const,
        properties: {
          ...scriptHelpProperties,
          sub_commands: {
            type: "array" as const,
            items: { type: "object" as const },
          },
        },
        required: scriptHelpRequired,
      },
    },
  },
  required: scriptHelpRequired,
};

export const initSessionOutputSchema = falconEnvelope({
  type: "object" as const,
  properties: {
    session_id: { type: "string" as const },
    created_at: { type: "string" as const, format: "date-time" },
    existing_aid_sessions: { type: "integer" as const },
    offline_queued: { type: "boolean" as const },
    scripts: { type: "array" as const, items: scriptHelpSchema },
    device_id: { type: "string" as const },
    platform: { type: "string" as const },
    pwd: { type: "string" as const },
    previous_commands: {
      type: "array" as const,
      items: { type: "string" as const },
    },
  },
  required: [
    "session_id",
    "created_at",
    "existing_aid_sessions",
    "offline_queued",
    "scripts",
  ],
});

export const executeCommandOutputSchema = falconEnvelope({
  type: "object" as const,
  properties: {
    session_id: { type: "string" as const },
    cloud_request_id: { type: "string" as const },
    queued_command_offline: { type: "boolean" as const },
  },
  required: ["session_id", "cloud_request_id", "queued_command_offline"],
});

export const checkCommandStatusOutputSchema = falconEnvelope({
  type: "object" as const,
  properties: {
    session_id: { type: "string" as const },
    complete: { type: "boolean" as const },
    stdout: { type: "string" as const },
    stderr: { type: "string" as const },
    base_command: { type: "string" as const },
    sequence_id: { type: "integer" as const },
    task_id: { type: "string" as const },
  },
  required: ["session_id", "complete", "stdout", "stderr"],
});

export const listSessionFilesOutputSchema = falconEnvelope({
  type: "object" as const,
  properties: {
    id: { type: "string" as const },
    session_id: { type: "string" as const },
    cloud_request_id: { type: "string" as const },
    name: { type: "string" as const },
    sha256: { type: "string" as const },
    size: { type: "integer" as const },
    stage: { type: "string" as const },
    status: { type: "string" as const },
    complete: { type: "boolean" as const },
    progress: { type: "number" as const },
    error_message: { type: "string" as const },
    created_at: { type: "string" as const, format: "date-time" },
    updated_at: { type: "string" as const, format: "date-time" },
    deleted_at: { type: "string" as const, format: "date-time" },
  },
  required: [
    "id",
    "session_id",
    "cloud_request_id",
    "name",
    "sha256",
    "size",
    "stage",
    "status",
    "complete",
    "progress",
    "error_message",
    "created_at",
    "updated_at",
    "deleted_at",
  ],
});
