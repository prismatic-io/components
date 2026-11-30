import { util } from "@prismatic-io/spectral";
import { READ_PATH, WRITE_PATH, WRITE_PATH_OR_ID } from "../constants";

export const pathBasename = (path: string): string =>
  path.split("/").filter(Boolean).pop() ?? "";

export const validatePath = (path: unknown): void => {
  const filePath = util.types.toString(path);
  if (!filePath.startsWith("/")) {
    throw new Error(
      `Dropbox requires all file paths to start with a leading "/". The file path "${filePath}" does not start with a "/".`,
    );
  }
};

export const validateReadPath = (path: unknown): void => {
  const p = util.types.toString(path);
  if (!READ_PATH.test(p)) {
    throw new Error(
      `Dropbox requires a path starting with "/", or an "id:", "rev:", or "ns:" reference. Received "${p}".`,
    );
  }
};

export const validateWritePathOrId = (path: unknown): void => {
  const p = util.types.toString(path);
  if (!WRITE_PATH_OR_ID.test(p)) {
    throw new Error(
      `Dropbox requires a path starting with "/", or an "id:" or "ns:" reference. Received "${p}".`,
    );
  }
};

export const validateWritePath = (path: unknown): void => {
  const p = util.types.toString(path);
  if (!WRITE_PATH.test(p)) {
    throw new Error(
      `Dropbox requires a path starting with "/" or an "ns:" reference. Received "${p}".`,
    );
  }
};
