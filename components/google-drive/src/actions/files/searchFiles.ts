import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { searchFilesInputs } from "../../inputs";
import { searchFilesOutputSchema } from "../../outputSchemas";
import { buildSearchFilesQuery, cleanStringInput, getDriveQueryParams } from "../../util";
import { fetchFiles } from "../../util/pagination";
import { searchFilesExamplePayload } from "../../examplePayloads";

export const searchFiles = action({
  display: {
    label: "Search Files",
    description: "Search for an existing file by Name",
  },
  performSafety: "notAllowed",
  perform: async (_context, params) => {
    const drive = createClient(params.connection);
    const finalQuery = buildSearchFilesQuery({
      folderId: params.folderId,
      searchQuery: params.filters.searchQuery,
      contains: params.filters.filesContainingSearchQuery,
      customQuery: params.filters.query,
    });

    const data = await fetchFiles({
      drive,
      initialParams: {
        q: cleanStringInput(finalQuery),
        fields: params.fields,
        pageToken: params.pagination.pageToken,
        pageSize: params.pagination.pageSize,
        ...getDriveQueryParams(params.driveId),
      },
      fetchAll: params.fetchAll,
    });

    if (data.files.length === 0) {
      throw new Error(`No results found for query: ${finalQuery}`);
    }
    return {
      data,
    };
  },
  inputs: searchFilesInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: searchFilesOutputSchema,
  }),
  examplePerform: async (): Promise<{ data: unknown }> => searchFilesExamplePayload,
  examplePayload: searchFilesExamplePayload,
});

export default searchFiles;
