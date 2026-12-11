import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { INTENT_API_BASE } from "../../constants";
import { getTemplateDetailsExamplePayload } from "../../examplePayloads/templates";
import { getTemplateDetailsInputs } from "../../inputs";
import { getTemplateDetailsOutputSchema } from "../../outputSchemas";
import type { TemplateDetailsResponse } from "../../types";

export const getTemplateDetails = action({
  display: {
    label: "Get Template Details",
    description:
      "Retrieve a configuration template's body and the variables it expects, which is what Deploy Template needs values for.",
  },
  inputs: getTemplateDetailsInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: getTemplateDetailsOutputSchema,
  }),
  performSafety: "safe",
  perform: async (context, { connection, templateId }) => {
    const client = await createClient(connection, context.debug.enabled);
    const { data } = await client.get<TemplateDetailsResponse>(
      `${INTENT_API_BASE}/template-programmer/template/${encodeURIComponent(templateId)}`,
    );

    return { data };
  },
  examplePayload: getTemplateDetailsExamplePayload,
});
