import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { getLabelByNameInputs } from "../../inputs";
import { getLabelByNameExamplePayload } from "../../examplePayloads";
import { getLabelByNameOutputSchema } from "../../outputSchemas";

export const getLabelByName = action({
  display: {
    label: "Get Label by Name",
    description: "Get a label (including ID) by its name.",
  },
  inputs: getLabelByNameInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: getLabelByNameOutputSchema,
  }),
  perform: async (context, params) => {
    const client = await createClient(params.connection);
    const { data } = await client.users.labels.list({
      userId: params.userId,
    });
    const labels = (data.labels ?? []).filter((label) => label.name === params.labelName);
    if (labels.length > 0) {
      return { data: labels[0] };
    }
    throw new Error(`Unable to find a label with name ${params.labelName}`);
  },
  examplePayload: getLabelByNameExamplePayload,
  performSafety: "safe",
});
