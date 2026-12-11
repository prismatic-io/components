import { dataSource, type Element } from "@prismatic-io/spectral";
import { createClient } from "../client";
import { INTENT_API_BASE } from "../constants";
import { selectTemplateProjectExamplePayload } from "../examplePayloads/templates";
import { selectTemplateProjectInputs } from "../inputs";

export const selectTemplateProject = dataSource({
  display: {
    label: "Select Template Project",
    description: "Select a project that groups configuration templates.",
  },
  inputs: selectTemplateProjectInputs,
  dataSourceType: "picklist",
  perform: async (_context, { connection }) => {
    const client = await createClient(connection);

    const { data } = await client.get<{ id: string; name?: string }[]>(
      `${INTENT_API_BASE}/template-programmer/project`,
    );

    const result = (data ?? []).map<Element>((project) => ({
      key: project.id,
      label: project.name || project.id,
    }));

    return { result };
  },
  examplePayload: selectTemplateProjectExamplePayload,
});
