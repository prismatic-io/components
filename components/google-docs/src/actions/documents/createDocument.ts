import { action, outputSchema } from "@prismatic-io/spectral";
import { getClient } from "../../client";
import { createDocumentInputs } from "../../inputs";
import { createDocumentExamplePayload } from "../../examplePayloads";
import { documentOutputSchema } from "../../outputSchemas";
import { serializeRequestError } from "../../utils";

export const createDocument = action({
  display: {
    label: "Create Document",
    description:
      "Creates a blank document using the title given in the request.",
  },
  examplePayload: createDocumentExamplePayload,
  performSafety: "notAllowed",
  examplePerform: async () => createDocumentExamplePayload,
  perform: async (context, { googleConnection, title }) => {
    const googleDocsClient = getClient(googleConnection);
    try {
      const { data } = await googleDocsClient.documents.create({
        requestBody: { title },
      });
      return { data };
    } catch (error) {
      throw new Error(serializeRequestError(error));
    }
  },
  inputs: createDocumentInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: documentOutputSchema,
  }),
});
