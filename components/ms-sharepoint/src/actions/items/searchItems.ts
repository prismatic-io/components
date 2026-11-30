import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { searchItemsExamplePayload } from "../../examplePayloads";
import { searchItemsInputs } from "../../inputs";
import { searchItemsOutputSchema } from "../../outputSchemas";
import { searchSiteDrives } from "../../util";

export const searchItems = action({
  display: {
    label: "Search Items",
    description: "Search for items across all drives in a SharePoint site.",
  },
  inputs: searchItemsInputs,
  performSafety: "notAllowed",
  perform: async (context, { connection, siteId, query }) => {
    const client = await createClient(connection, context.debug.enabled);
    const results = await searchSiteDrives(client, siteId, query);

    const data: Record<string, unknown[]> = {};
    for (const { driveName, items } of results) {
      data[driveName] = items;
    }

    return { data };
  },
  examplePerform: async () => searchItemsExamplePayload,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: searchItemsOutputSchema,
  }),
  examplePayload: searchItemsExamplePayload,
});
