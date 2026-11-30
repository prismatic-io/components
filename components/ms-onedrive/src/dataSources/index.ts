import { listDrivesDataSource } from "./listDrivesDataSource";
import { listFilesInDirectory } from "./listFilesInDirectory";
import { listFolders } from "./listFolders";
import { listGroupsDataSource } from "./listGroupsDataSource";
import { listUsers } from "./listUsers";
import { selectDriveItem } from "./selectDriveItem";
import { selectDrivesFromSites } from "./selectDrivesFromSites";
import { selectFoldersFromDrives } from "./selectFoldersFromDrives";
import { selectSite } from "./selectSite";
import { selectSites } from "./selectSites";
import { selectSubscription } from "./selectSubscription";

export default {
  listDrives: listDrivesDataSource,
  listFolders,
  listFilesInDirectory,
  listGroups: listGroupsDataSource,
  listUsers,
  selectDriveItem,
  selectDrivesFromSites,
  selectFoldersFromDrives,
  selectSite,
  selectSites,
  selectSubscription,
};
