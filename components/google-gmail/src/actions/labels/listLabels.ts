import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { listLabelsInputs } from "../../inputs";
import { listLabelsExamplePayload } from "../../examplePayloads";
import { listLabelsOutputSchema } from "../../outputSchemas";

export const listLabels = action({
  display: {
    label: "List Labels",
    description: "List all labels within this account.",
  },
  inputs: listLabelsInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: listLabelsOutputSchema,
  }),
  perform: async (context, params) => {
    const client = await createClient(params.connection);
    const { data } = await client.users.labels.list({
      userId: params.userId,
    });
    return { data };
  },
  examplePayload: listLabelsExamplePayload,
  performSafety: "safe",
});
