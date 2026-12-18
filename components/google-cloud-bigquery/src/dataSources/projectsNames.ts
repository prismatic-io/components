import { dataSource, type Element } from "@prismatic-io/spectral";
import { createClient } from "../client";
import { projectsNamesInputs } from "../inputs";

export const projectsNames = dataSource({
  display: {
    label: "Select Project",
    description: "A picklist of projects in the Google Cloud account.",
  },
  inputs: projectsNamesInputs,
  perform: async (_context, { connection }) => {
    const client = createClient(connection);
    const { data } = await client.projects.list();
    if (data.projects) {
      const result = data.projects
        ?.map<Element>((project) => ({
          label:
            project?.friendlyName ||
            project?.projectReference?.projectId ||
            project.id,
          key: project.id ? project.id.toString() : "",
        }))
        .sort((a, b) => ((a.label ?? "") < (b.label ?? "") ? -1 : 1));
      return { result };
    }
    return Promise.resolve({ result: [] });
  },
  dataSourceType: "picklist",
  examplePayload: {
    result: [
      { label: "My Analytics Project", key: "my-analytics-project" },
      { label: "My Data Project", key: "my-data-project" },
    ],
  },
});
