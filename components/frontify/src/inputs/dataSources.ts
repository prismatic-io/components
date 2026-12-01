import { input, util } from "@prismatic-io/spectral";
import { brandId, connection, libraryId, projectId } from "./common";

const assetId = input({
  label: "Asset ID",
  type: "string",
  required: true,
  comments: "The unique identifier for the Asset.",
  example: "eyJpZG...",
  placeholder: "Enter asset ID",
  clean: util.types.toString,
});

export const brandDataSourceInputs = {
  connection,
};

export const libraryAssetDataSourceInputs = {
  connection,
  libraryId: { ...libraryId, dataSource: undefined },
};

export const libraryDataSourceInputs = {
  connection,
  brandId: { ...brandId, dataSource: undefined },
};

export const workspaceProjectDatasourceInputs = {
  connection,
  brandId: { ...brandId, dataSource: undefined },
};

export const workspaceProjectAssetDataSourceInputs = {
  connection,
  projectId: { ...projectId, dataSource: undefined },
};

export const selectLibraryCollectionInputs = {
  connection,
  libraryId: { ...libraryId, dataSource: undefined },
};

export const selectLibraryFolderInputs = {
  connection,
  libraryId: { ...libraryId, dataSource: undefined },
};

export const selectWorkspaceProjectFolderInputs = {
  connection,
  projectId: { ...projectId, dataSource: undefined },
};

export const selectWebhookInputs = {
  connection,
};

export const selectRelatedAssetInputs = {
  connection,
  assetId,
};
