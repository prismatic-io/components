import { input, structuredObjectInput, util } from "@prismatic-io/spectral";
import { asStringArray, cleanNumber, cleanString } from "../utils";
import { connection } from "./common";

const sourceIP = input({
  label: "Source IP Address",
  type: "string",
  required: true,
  comments: "The IP address the traced flow starts from.",
  placeholder: "Enter source IP address",
  example: "10.10.20.51",
  clean: util.types.toString,
});

const destIP = input({
  label: "Destination IP Address",
  type: "string",
  required: true,
  comments: "The IP address the traced flow is sent to.",
  placeholder: "Enter destination IP address",
  example: "10.10.30.72",
  clean: util.types.toString,
});

const flowDetails = structuredObjectInput({
  label: "Flow Details",
  comments:
    "Optional port and protocol details that narrow the traced flow. The source and destination addresses stay above, since they identify the flow itself.",
  inputs: {
    sourcePort: input({
      label: "Source Port",
      type: "string",
      required: false,
      comments: "The source port of the traced flow.",
      placeholder: "Enter source port",
      example: "50000",
      clean: cleanNumber,
    }),
    destPort: input({
      label: "Destination Port",
      type: "string",
      required: false,
      comments: "The destination port of the traced flow.",
      placeholder: "Enter destination port",
      example: "443",
      clean: cleanNumber,
    }),
    protocol: input({
      label: "Protocol",
      type: "string",
      required: false,
      comments: "The transport protocol of the traced flow.",
      clean: cleanString,
      model: [
        { label: "TCP", value: "TCP" },
        { label: "UDP", value: "UDP" },
      ],
    }),
  },
});

const traceOptions = structuredObjectInput({
  label: "Trace Options",
  comments:
    "Options that control how the trace runs and what additional data is collected.",
  inputs: {
    inclusions: input({
      label: "Inclusions",
      type: "string",
      collection: "valuelist",
      required: false,
      comments:
        "Extra data to collect along the path, such as INTERFACE-STATS, QOS-STATS, DEVICE-STATS, PERFORMANCE-STATS, or ACL-TRACE.",
      placeholder: "Enter inclusion",
      example: "INTERFACE-STATS",
      clean: asStringArray,
    }),
    controlPath: input({
      label: "Control Path",
      type: "boolean",
      required: false,
      comments:
        "When true, traces the control plane path rather than the data plane path.",
      clean: util.types.toBool,
    }),
    periodicRefresh: input({
      label: "Periodic Refresh",
      type: "boolean",
      required: false,
      comments:
        "When true, Catalyst Center reruns the trace on a schedule and keeps the result current.",
      clean: util.types.toBool,
    }),
  },
});

const flowAnalysisId = input({
  label: "Path Trace ID",
  type: "string",
  required: true,
  comments:
    "The flow analysis ID returned by Initiate Path Trace. Path traces run asynchronously, so retrieve the result with this ID once the trace completes.",
  placeholder: "Enter path trace ID",
  example: "b8c9d0e1-f2a3-4456-8b7c-8d9e0f1a2b3c",
  clean: util.types.toString,
});

export const initiatePathTraceInputs = {
  connection,
  sourceIP,
  destIP,
  flowDetails,
  traceOptions,
};

export const getPathTraceInputs = {
  connection,
  flowAnalysisId,
};
