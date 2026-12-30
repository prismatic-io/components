import { action, outputSchema, util } from "@prismatic-io/spectral";
import { getClient } from "../../client";
import { getDocumentInputs } from "../../inputs";
import { getDocumentExamplePayload } from "../../examplePayloads";
import { documentOutputSchema } from "../../outputSchemas";
import { handleErrors } from "@prismatic-io/spectral/http";

export const getDocument = action({
  display: {
    label: "Get Document",
    description: "Gets the latest version of the specified document.",
  },
  examplePayload: getDocumentExamplePayload,
  performSafety: "safe",
  perform: async (
    context,
    { googleConnection, documentId, suggestionsViewMode },
  ) => {
    const googleDocsClient = getClient(googleConnection);
    try {
      const { data } = await googleDocsClient.documents.get({
        documentId,
        suggestionsViewMode,
      });
      return { data };
    } catch (error) {
      const handled = handleErrors(error);
      const serialized = util.types.toJSON(handled);
      throw new Error(serialized);
    }
  },
  inputs: getDocumentInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: documentOutputSchema,
  }),
});
