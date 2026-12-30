import { action, outputSchema } from "@prismatic-io/spectral";
import { getClient } from "../../client";
import { batchUpdateDocumentsInputs } from "../../inputs";
import { batchUpdateDocumentsExamplePayload } from "../../examplePayloads";
import { batchUpdateDocumentsOutputSchema } from "../../outputSchemas";
import type { docs_v1 } from "@googleapis/docs";
import { serializeRequestError } from "../../utils";

export const batchUpdateDocuments = action({
  display: {
    label: "Batch Update Documents",
    description: "Applies one or more updates to the document.",
  },
  examplePayload: batchUpdateDocumentsExamplePayload,
  performSafety: "notAllowed",
  examplePerform: async () => batchUpdateDocumentsExamplePayload,
  perform: async (
    context,
    {
      googleConnection,
      documentId,
      requests,
      requiredRevisionId,
      targetRevisionId,
    },
  ) => {
    const googleDocsClient = getClient(googleConnection);

    if (requests !== undefined && !Array.isArray(requests)) {
      throw new Error("Requests input must be a valid JSON array.");
    }

    const writeControl: docs_v1.Schema$WriteControl | undefined =
      requiredRevisionId || targetRevisionId
        ? { requiredRevisionId, targetRevisionId }
        : undefined;

    try {
      const { data } = await googleDocsClient.documents.batchUpdate({
        documentId,
        requestBody: {
          requests,
          writeControl,
        },
      });
      return { data };
    } catch (error) {
      throw new Error(serializeRequestError(error));
    }
  },
  inputs: batchUpdateDocumentsInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: batchUpdateDocumentsOutputSchema,
  }),
});
