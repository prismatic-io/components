import { action, outputSchema } from "@prismatic-io/spectral";
import { getOneDriveClient } from "../../client";
import { SEARCH_TIMEOUT_MS } from "../../constants";
import { searchFilesMicrosoftSearchExamplePayload } from "../../examplePayloads";
import { searchFilesMicrosoftSearchInputs } from "../../inputs";
import { searchFilesMicrosoftSearchOutputSchema } from "../../outputSchemas";
import { searchDriveItems } from "../../util";

export const searchFilesMicrosoftSearch = action({
  display: {
    label: "Search Files (Microsoft Search)",
    description:
      "Searches files with the Microsoft Search API, matching file names and content across every drive the user can access, including names that Search Drive misses (such as O'Brien). Personal Microsoft accounts are not supported by Microsoft Search; use Search Drive for those. The returned total is an estimate and can change between requests.",
  },
  performSafety: "notAllowed",
  perform: async (context, { connection, ...search }) => {
    const client = getOneDriveClient(
      connection,
      context.debug.enabled,
      SEARCH_TIMEOUT_MS,
    );
    return {
      data: await searchDriveItems(client, search),
    };
  },
  examplePerform: async () => searchFilesMicrosoftSearchExamplePayload,
  inputs: searchFilesMicrosoftSearchInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: searchFilesMicrosoftSearchOutputSchema,
  }),
  examplePayload: searchFilesMicrosoftSearchExamplePayload,
});
