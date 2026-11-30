import {
  DRIVE_ROOT_PREFIX,
  GRAPH_RESOURCE_PREFIXES,
  ROOT_CHILDREN_PATH,
} from "../constants";

const decodedOnce = (value: string): string => {
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
};

export const rootItemPath = (path: string): string =>
  `/me/drive/root:${path
    .split("/")
    .map((segment) => encodeURIComponent(decodedOnce(segment)))
    .join("/")}`;

export const rootChildrenPath = (dir: string): string =>
  dir === "/" ? ROOT_CHILDREN_PATH : `${rootItemPath(dir)}:/children`;

export const folderChildrenPath = (dir: string): string =>
  GRAPH_RESOURCE_PREFIXES.some((prefix) => dir.startsWith(prefix))
    ? dir
    : rootChildrenPath(dir);

export const userPath = (userId: string): string =>
  `/users/${encodeURIComponent(decodedOnce(userId))}`;

export const driveRootPath = (path: string): string =>
  path.startsWith(DRIVE_ROOT_PREFIX) ? path : `${DRIVE_ROOT_PREFIX}${path}`;

export const odataStringLiteral = (value: string): string =>
  `'${encodeURIComponent(decodedOnce(value).replace(/'/g, "''"))}'`;
