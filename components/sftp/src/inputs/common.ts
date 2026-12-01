import { input, util } from "@prismatic-io/spectral";

export const connection = input({
  label: "Connection",
  type: "connection",
  required: true,
  comments: "The SFTP connection to use.",
});

export const path = input({
  label: "Path",
  placeholder: "Enter path",
  type: "string",
  required: true,
  comments: "The path of the directory on the SFTP server to list files from.",
  example: "/path/to/directory/",
  clean: util.types.toString,
});

export const pattern = input({
  label: "Pattern",
  default: "*",
  placeholder: "Enter pattern",
  type: "string",
  required: false,
  comments: "The glob-style pattern for filtering files (e.g., *.txt).",
  example: "*.txt",
  clean: util.types.toString,
});

export const includeSubdirectories = input({
  label: "Include Subdirectories",
  default: "false",
  type: "boolean",
  required: false,
  comments:
    "When true, recursively monitors files in all subdirectories. When false, only monitors files in the specified directory.",
  clean: util.types.toBool,
});
