import { util } from "@prismatic-io/spectral";
import { MY_DRIVE } from "../constants";
import type { SearchFilesQueryParts } from "../types";

export const isMyDrive = (driveId: unknown): boolean => driveId === MY_DRIVE;

export const getDriveQueryParams = (
  driveId: string,
):
  | {
      supportsAllDrives: boolean;
      includeItemsFromAllDrives: boolean;
      corpora: string;
      driveId?: undefined;
    }
  | {
      driveId: string;
      supportsAllDrives: boolean;
      includeItemsFromAllDrives: boolean;
      corpora: string;
    } => {
  if (isMyDrive(driveId)) {
    return {
      supportsAllDrives: false,
      includeItemsFromAllDrives: false,
      corpora: "user",
    };
  }
  return {
    driveId,
    supportsAllDrives: true,
    includeItemsFromAllDrives: true,
    corpora: driveId ? "drive" : undefined,
  };
};

export const getParentsField = (folderId: string | undefined): { parents?: string[] } =>
  folderId ? { parents: [folderId] } : {};

export const buildActivityFilter = (windowStart: string, triggerEvents: string[]): string => {
  const timeClause = `time > "${windowStart}"`;
  return triggerEvents.length > 0
    ? `${timeClause} AND detail.action_detail_case:(${triggerEvents.join(" ")})`
    : timeClause;
};

export const escapeDriveQueryValue = (value: string): string =>
  value.replace(/\\/g, "\\\\").replace(/'/g, "\\'");

const nameClause = (searchQuery: string, contains?: boolean): string =>
  contains
    ? `name contains '${escapeDriveQueryValue(searchQuery)}'`
    : `name = '${escapeDriveQueryValue(searchQuery)}'`;

export const buildSearchFilesQuery = ({
  folderId,
  searchQuery,
  contains,
  customQuery,
}: SearchFilesQueryParts): string =>
  [
    folderId ? `'${escapeDriveQueryValue(folderId)}' in parents` : undefined,
    searchQuery ? nameClause(searchQuery, contains) : undefined,
    customQuery,
  ]
    .filter((part) => util.types.isString(part) && part !== "")
    .join(" and ");

export const buildFileListQuery = (
  userQuery: string | undefined,
  parentIds: string[] | undefined,
): string | undefined => {
  if (!parentIds?.length) {
    return userQuery;
  }
  const parents = parentIds.map((id) => `'${escapeDriveQueryValue(id)}' in parents`).join(" or ");
  const folderCondition = parentIds.length > 1 ? `(${parents})` : parents;
  return userQuery ? `(${userQuery}) and ${folderCondition}` : folderCondition;
};
