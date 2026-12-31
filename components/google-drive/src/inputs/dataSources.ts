import { driveId as baseDriveId, connection, query } from "./common";
import { fileListFilterInputs } from "./fileListFilters";

const { dataSource: baseDriveIdDataSource, ...driveId } = baseDriveId;

export const selectDriveInputs = { connection };

export const selectFilesInputs = { connection, driveId, query, ...fileListFilterInputs };

export const selectFolderInputs = { connection, driveId };
