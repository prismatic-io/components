import { brandDataSource } from "./brandDataSource";
import { libraryAssetDataSource } from "./libraryAssetDataSource";
import { libraryDataSource } from "./libraryDataSource";
import { selectLibraryCollection } from "./selectLibraryCollection";
import { selectLibraryFolder } from "./selectLibraryFolder";
import { selectRelatedAsset } from "./selectRelatedAsset";
import { selectWebhook } from "./selectWebhook";
import { selectWorkspaceProjectFolder } from "./selectWorkspaceProjectFolder";
import { workspaceProjectAssetDataSource } from "./workspaceProjectAssetDataSource";
import { workspaceProjectDatasource } from "./workspaceProjectDatasource";

export default {
  brandDataSource,
  libraryDataSource,
  libraryAssetDataSource,
  workspaceProjectDatasource,
  workspaceProjectAssetDataSource,
  selectWorkspaceProjectFolder,
  selectWebhook,
  selectRelatedAsset,
  selectLibraryFolder,
  selectLibraryCollection,
};
