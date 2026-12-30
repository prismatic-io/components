import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { updateLabelsInputs } from "../../inputs";
import { updateLabelsExamplePayload } from "../../examplePayloads";
import { updateLabelsOutputSchema } from "../../outputSchemas";

export const updateLabels = action({
  display: {
    label: "Update Message Labels",
    description: "Add or remove labels from a message.",
  },
  inputs: updateLabelsInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: updateLabelsOutputSchema,
  }),
  performSafety: "notAllowed",
  perform: async (context, params) => {
    const client = await createClient(params.connection);
    const { data } = await client.users.messages.modify({
      userId: params.userId,
      id: params.messageId,
      requestBody: {
        addLabelIds: params.addLabels,
        removeLabelIds: params.removeLabels,
      },
    });
    return { data };
  },
  examplePerform: async () => updateLabelsExamplePayload,
  examplePayload: updateLabelsExamplePayload,
});
