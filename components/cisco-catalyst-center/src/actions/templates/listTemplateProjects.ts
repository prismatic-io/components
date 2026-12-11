import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { INTENT_API_BASE } from "../../constants";
import { listTemplateProjectsExamplePayload } from "../../examplePayloads/templates";
import { listTemplateProjectsInputs } from "../../inputs";
import { listTemplateProjectsOutputSchema } from "../../outputSchemas";
import type { TemplateProject } from "../../types";

export const listTemplateProjects = action({
  display: {
    label: "List Template Projects",
    description:
      "List the projects that group configuration templates in Template Editor.",
  },
  inputs: listTemplateProjectsInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: listTemplateProjectsOutputSchema,
  }),
  performSafety: "notAllowed",
  examplePerform: async () => listTemplateProjectsExamplePayload,
  perform: async (context, { connection }) => {
    const client = await createClient(connection, context.debug.enabled);
    const { data } = await client.get<TemplateProject[]>(
      `${INTENT_API_BASE}/template-programmer/project`,
    );

    return { data };
  },
  examplePayload: listTemplateProjectsExamplePayload,
});
