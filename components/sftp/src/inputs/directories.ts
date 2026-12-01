import { input, util } from "@prismatic-io/spectral";
import { connection, path, pattern, includeSubdirectories } from "./common";

const recursive = input({
  label: "Include Subfolders",
  comments:
    "When true, recursively creates any missing directories in the path.",
  type: "boolean",
  required: false,
  default: "true",
  clean: util.types.toBool,
});

const includeDirectories = input({
  label: "Include Directories",
  default: "false",
  type: "boolean",
  required: false,
  comments:
    "When true, lists directories in addition to files. When false, only lists files.",
  clean: util.types.toBool,
});

export const createDirectoryInputs = { connection, path, recursive };
export const listDirectoryInputs = {
  connection,
  path,
  pattern,
  includeSubdirectories,
  includeDirectories,
};
