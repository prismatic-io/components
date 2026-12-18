import { dataSource, type Element } from "@prismatic-io/spectral";
import { createClient } from "../client";
import { selectDatasetInputs } from "../inputs";

export const selectDataset = dataSource({
  display: {
    label: "Select Dataset",
    description: "A picklist of datasets in the specified project.",
  },
  inputs: selectDatasetInputs,
  perform: async (_context, { connection, projectId }) => {
    const client = createClient(connection);
    const { data } = await client.datasets.list({
      projectId: projectId || undefined,
    });
    if (data.datasets) {
      const result = data.datasets
        .map<Element>((dataset) => ({
          label:
            dataset?.friendlyName ||
            dataset?.datasetReference?.datasetId ||
            dataset.id,
          key:
            dataset.datasetReference?.datasetId || dataset.id?.toString() || "",
        }))
        .sort((a, b) => ((a.label ?? "") < (b.label ?? "") ? -1 : 1));
      return { result };
    }
    return Promise.resolve({ result: [] });
  },
  dataSourceType: "picklist",
  examplePayload: {
    result: [
      { label: "Analytics Dataset", key: "analytics_dataset" },
      { label: "Sales Dataset", key: "sales_dataset" },
    ],
  },
});
