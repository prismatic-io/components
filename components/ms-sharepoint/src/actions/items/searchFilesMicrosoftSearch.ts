import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { searchFilesMicrosoftSearchExamplePayload } from "../../examplePayloads";
import { searchFilesMicrosoftSearchInputs } from "../../inputs";
import { searchFilesMicrosoftSearchOutputSchema } from "../../outputSchemas";
import { searchDriveItems } from "../../util";

export const searchFilesMicrosoftSearch = action({
  display: {
    label: "Search Files (Microsoft Search)",
    description:
      "Search files by name and content with Microsoft Search, optionally limited to one SharePoint site. Unlike Search Items, it also matches names such as O'Brien. The returned total is an estimate and can change between requests.",
  },
  inputs: searchFilesMicrosoftSearchInputs,
  performSafety: "notAllowed",
  perform: async (context, { connection, query, ...search }) => {
    const client = await createClient(connection, context.debug.enabled);
    const data = await searchDriveItems(client, { queryString: query, ...search });
    return { data };
  },
  examplePerform: async () => searchFilesMicrosoftSearchExamplePayload,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: searchFilesMicrosoftSearchOutputSchema,
  }),
  examplePayload: searchFilesMicrosoftSearchExamplePayload,
});
