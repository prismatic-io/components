import { connectionInput, datasetId, projectId } from "./common";

export const projectsNamesInputs = {
  connection: connectionInput,
};

export const selectDatasetInputs = {
  connection: connectionInput,
  projectId: { ...projectId, dataSource: undefined },
};

export const selectJobInputs = {
  connection: connectionInput,
  projectId: { ...projectId, dataSource: undefined },
};

export const selectModelInputs = {
  connection: connectionInput,
  projectId: { ...projectId, dataSource: undefined },
  datasetId: { ...datasetId, dataSource: undefined },
};

export const selectRoutineInputs = {
  connection: connectionInput,
  projectId: { ...projectId, dataSource: undefined },
  datasetId: { ...datasetId, dataSource: undefined },
};

export const tablesNamesInputs = {
  connection: connectionInput,
  projectId: { ...projectId, dataSource: undefined },
  datasetId: { ...datasetId, dataSource: undefined },
};
