import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { INTENT_API_BASE } from "../../constants";
import { listTemplatesExamplePayload } from "../../examplePayloads/templates";
import { listTemplatesInputs } from "../../inputs";
import { listTemplatesOutputSchema } from "../../outputSchemas";
import type { TemplateSummary } from "../../types";

export const listTemplates = action({
  display: {
    label: "List Templates",
    description:
      "List the configuration templates available to deploy, optionally narrowed by project, software type, or device family.",
  },
  inputs: listTemplatesInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: listTemplatesOutputSchema,
  }),
  performSafety: "notAllowed",
  examplePerform: async () => listTemplatesExamplePayload,
  perform: async (context, { connection, projectId, filters }) => {
    const client = await createClient(connection, context.debug.enabled);
    const { projectNames, softwareType, productFamily, unCommitted } =
      filters ?? {};

    const { data } = await client.get<TemplateSummary[]>(
      `${INTENT_API_BASE}/template-programmer/template`,
      {
        params: {
          projectId,
          projectNames,
          softwareType,
          productFamily,
          unCommitted,
        },
      },
    );

    return { data };
  },
  examplePayload: listTemplatesExamplePayload,
});
