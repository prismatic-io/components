import { input, structuredObjectInput, util } from "@prismatic-io/spectral";
import { connection, fetchAll, limit, page } from "./common";

export const installWebhookInputs = {
  connection,
  projectId: input({
    label: "Workspace Project ID or Library ID",
    type: "string",
    required: true,
    comments:
      "The ID of the Workspace Project or Library to attach the Webhook to.",
    example: "eyJpZGV...",
    placeholder: "Enter workspace project or library ID",
    clean: util.types.toString,
  }),
  name: input({
    label: "Webhook Name",
    type: "string",
    required: true,
    comments: "A descriptive label to identify the Webhook in Frontify.",
    example: "My Webhook",
    placeholder: "Enter webhook name",
    clean: util.types.toString,
  }),
  notificationUrl: input({
    label: "Notification URL",
    type: "string",
    required: true,
    comments:
      "The URL that the Webhook will send notifications to when triggered.",
    example: "https://example.com/webhook",
    placeholder: "Enter notification URL",
    clean: util.types.toString,
  }),
};

export const listWebhooksInputs = {
  connection,
  fetchAll,
  pagination: structuredObjectInput({
    label: "Pagination",
    required: false,
    comments: "Page navigation controls.",
    inputs: { page, limit },
  }),
};

export const uninstallWebhookInputs = {
  connection,
  webhookId: input({
    label: "Webhook ID",
    type: "string",
    required: true,
    comments: "The ID of the Webhook to uninstall.",
    example: "eyJpZGV...",
    placeholder: "Enter webhook ID",
    clean: util.types.toString,
    dataSource: "selectWebhook",
  }),
};
