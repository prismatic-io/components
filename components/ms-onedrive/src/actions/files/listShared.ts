import { action, outputSchema } from "@prismatic-io/spectral";
import { getOneDriveClient } from "../../client";
import { listSharedExamplePayload } from "../../examplePayloads";
import { listSharedInputs } from "../../inputs";
import { listSharedOutputSchema } from "../../outputSchemas";
import { handleErrors } from "../../util";

export const listShared = action({
  display: {
    label: "List Shared (Deprecated)",
    description:
      "Lists shared items in SharePoint or OneDrive. Deprecated: Microsoft Graph stops returning data from this endpoint after November 2026; after that the action returns an empty list rather than an error.",
  },
  inputs: listSharedInputs,
  performSafety: "notAllowed",
  perform: async (context, { connection }) => {
    const client = getOneDriveClient(connection, context.debug.enabled);

    return {
      data: await handleErrors(client.get("/me/insights/shared")),
    };
  },
  examplePerform: async () => listSharedExamplePayload,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: listSharedOutputSchema,
  }),
  examplePayload: listSharedExamplePayload,
});

export default listShared;
