import { randomUUID } from "node:crypto";
import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { SHARED_DRIVE_PARAMS, WEBHOOK_CHANNEL_TYPE } from "../../constants";
import { createDriveWebhookInputs } from "../../inputs";
import { createDriveWebhookOutputSchema } from "../../outputSchemas";
import { createDriveWebhookExamplePayload } from "../../examplePayloads";
import { isMyDrive } from "../../util";

export const createDriveWebhook = action({
  display: {
    label: "Create Webhook for Drive",
    description: "Create a webhook to receive notifications of changes to a Google Drive",
  },
  inputs: createDriveWebhookInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: createDriveWebhookOutputSchema,
  }),
  performSafety: "notAllowed",
  perform: async (_context, params) => {
    const client = createClient(params.connection);
    const driveId = isMyDrive(params.driveId) ? undefined : params.driveId;
    const startPageTokenResponse = await client.changes.getStartPageToken({
      driveId,
      ...SHARED_DRIVE_PARAMS,
    });
    const { data } = await client.changes.watch({
      driveId,
      requestBody: {
        id: randomUUID(),
        type: WEBHOOK_CHANNEL_TYPE,
        address: params.endpoint,
        expiration: params.expiration,
      },
      ...SHARED_DRIVE_PARAMS,
      pageToken: startPageTokenResponse.data.startPageToken,
    });
    return { data };
  },
  examplePerform: async (_context, { endpoint, expiration }): Promise<{ data: unknown }> => ({
    data: {
      ...createDriveWebhookExamplePayload.data,
      address: endpoint,
      expiration: expiration || createDriveWebhookExamplePayload.data.expiration,
    },
  }),
  examplePayload: createDriveWebhookExamplePayload,
});
