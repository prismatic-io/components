import { input, util } from "@prismatic-io/spectral";
import { sequenceIdClean, toTrimmedString } from "../utils";
import { connection } from "./common";
import { hostId } from "./hosts";

const sessionId = input({
  label: "Session ID",
  type: "string",
  required: true,
  comments:
    "The Real Time Response session to run against, returned by Initialize RTR Session.",
  clean: util.types.toString,
  placeholder: "Enter an RTR session ID",
  example: "01234567-89ab-cdef-0123-456789abcdef",
});

const baseCommand = input({
  label: "Base Command",
  type: "string",
  required: true,
  comments:
    "The RTR command to run, such as ls, ps, or cat. Must match the first word of the command string.",
  clean: toTrimmedString,
  placeholder: "Enter a base command",
  example: "ls",
});

const commandString = input({
  label: "Command String",
  type: "string",
  required: true,
  comments:
    "The full command including its arguments. The first word must equal the base command.",
  clean: util.types.toString,
  placeholder: "Enter the full command",
  example: "ls C:\\Windows\\Temp",
});

const cloudRequestId = input({
  label: "Cloud Request ID",
  type: "string",
  required: true,
  comments:
    "The identifier returned when the command was submitted. RTR commands run asynchronously, so results are collected with this value.",
  clean: util.types.toString,
  placeholder: "Enter a cloud request ID",
  example: "01234567-89ab-cdef-0123-456789abcdef",
});

const sequenceId = input({
  label: "Sequence ID",
  type: "string",
  required: false,
  default: "0",
  comments:
    "The chunk of command output to retrieve. Long output is returned in sequence, starting at zero.",
  clean: sequenceIdClean,
  placeholder: "Enter a sequence number",
  example: "0",
});

const queueOffline = input({
  label: "Queue If Offline",
  type: "boolean",
  required: false,
  default: "false",
  comments:
    "When true, queues the session for up to seven days so it runs once the host next comes online.",
  clean: util.types.toBool,
});

export const checkCommandStatusInputs = {
  connection,
  cloudRequestId,
  sequenceId,
};

export const deleteSessionInputs = { connection, sessionId };

export const executeCommandInputs = {
  connection,
  sessionId,
  baseCommand,
  commandString,
};

export const initSessionInputs = { connection, hostId, queueOffline };

export const listSessionFilesInputs = { connection, sessionId };
