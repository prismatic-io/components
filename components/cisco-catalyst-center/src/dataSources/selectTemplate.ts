import { dataSource, type Element } from "@prismatic-io/spectral";
import { createClient } from "../client";
import { INTENT_API_BASE } from "../constants";
import { selectTemplateExamplePayload } from "../examplePayloads/templates";
import { selectTemplateInputs } from "../inputs";

export const selectTemplate = dataSource({
  display: {
    label: "Select Template",
    description: "Select a configuration template to deploy.",
  },
  inputs: selectTemplateInputs,
  dataSourceType: "picklist",
  perform: async (_context, { connection }) => {
    const client = await createClient(connection);

    const { data } = await client.get<
      { templateId: string; name?: string; projectName?: string }[]
    >(`${INTENT_API_BASE}/template-programmer/template`);

    const result = (data ?? []).map<Element>((template) => ({
      key: template.templateId,
      label: template.projectName
        ? `${template.projectName} / ${template.name ?? template.templateId}`
        : (template.name ?? template.templateId),
    }));

    return { result };
  },
  examplePayload: selectTemplateExamplePayload,
});
