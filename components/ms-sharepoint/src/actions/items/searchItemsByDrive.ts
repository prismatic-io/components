import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { searchItemsByDriveExamplePayload } from "../../examplePayloads";
import { searchItemsByDriveInputs } from "../../inputs";
import { searchItemsByDriveOutputSchema } from "../../outputSchemas";
import { searchSiteDrives } from "../../util";

export const searchItemsByDrive = action({
  display: {
    label: "Search Items by Drive",
    description:
      "Search for items across all drives in a SharePoint site, returning each drive's ID and name with its matches.",
  },
  inputs: searchItemsByDriveInputs,
  performSafety: "notAllowed",
  perform: async (context, { connection, siteId, query }) => {
    const client = await createClient(connection, context.debug.enabled);
    return { data: await searchSiteDrives(client, siteId, query) };
  },
  examplePerform: async () => searchItemsByDriveExamplePayload,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: searchItemsByDriveOutputSchema,
  }),
  examplePayload: searchItemsByDriveExamplePayload,
});
