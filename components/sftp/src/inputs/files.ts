import { input, util } from "@prismatic-io/spectral";
import { toBufferData } from "../util/clean";
import { connection } from "./common";

const returnBuffer = input({
  label: "Return Buffer",
  type: "boolean",
  required: true,
  default: "false",
  comments:
    "When true, treats the file as a binary file with content type 'application/octet-stream', even if it is a text file. This is helpful if you are processing non-UTF-8 text files, as the runner assumes text files are UTF-8.",
  clean: util.types.toBool,
});

const fastGetReturnBuffer = input({
  ...returnBuffer,
  label: "Return Buffer (Deprecated)",
  required: false,
  comments:
    "Deprecated: use Detect Content Type instead. When true, returns 'application/octet-stream' even if Detect Content Type is true. Has no effect otherwise, since Fast Get returns 'application/octet-stream' unless Detect Content Type is true.",
});

const detectContentType = input({
  label: "Detect Content Type",
  type: "boolean",
  required: false,
  default: "false",
  comments:
    "When true, returns the file's MIME type based on its extension (for example, 'text/csv') instead of 'application/octet-stream'. The runner decodes text types as UTF-8, so leave this off for non-UTF-8 text files.",
  clean: util.types.toBool,
});

const outputPath = input({
  label: "Path",
  placeholder: "Enter path",
  type: "string",
  required: true,
  comments: "The path to the file on the SFTP server.",
  example: "/we/love/commas.csv",
  clean: util.types.toString,
});

const outputPathAppend = input({
  ...outputPath,
  placeholder: "Enter path",
  comments: "The path on the SFTP server where data will be appended.",
  example: "/path/to/remote/file.txt",
});

const data = input({
  label: "Data",
  placeholder: "Enter data",
  type: "text",
  required: true,
  comments: "The text or data to write into the file.",
  clean: toBufferData,
});

const dataAppend = input({
  ...data,
  placeholder: "Enter data",
  comments: "The text or data to append to the file.",
});

const inputPath = input({
  label: "Path",
  placeholder: "Enter path",
  type: "string",
  required: true,
  comments: "The full path to the file on the SFTP server.",
  example: "/path/to/file.txt",
  clean: util.types.toString,
});

const deleteFilePath = input({
  label: "Path",
  placeholder: "Enter path",
  type: "string",
  required: true,
  comments: "The full path to the file on the SFTP server to delete.",
  example: "/path/to/file.txt",
  clean: util.types.toString,
});

const sourcePath = input({
  label: "Source Path",
  placeholder: "Enter source path",
  type: "string",
  required: true,
  comments: "The current path of the file on the SFTP server.",
  example: "/my/starting/path.txt",
  clean: util.types.toString,
});

const destinationPath = input({
  label: "Destination Path",
  placeholder: "Enter destination path",
  type: "string",
  required: true,
  comments: "The new path where the file will be moved on the SFTP server.",
  example: "/my/destination/path.txt",
  clean: util.types.toString,
});

export const readFileInputs = { connection, inputPath, returnBuffer };
export const fastGetInputs = {
  connection,
  inputPath,
  returnBuffer: fastGetReturnBuffer,
  detectContentType,
};
export const statFileInputs = { connection, inputPath };
export const deleteFileInputs = { connection, path: deleteFilePath };
export const moveFileInputs = { connection, sourcePath, destinationPath };
export const writeFileInputs = { connection, outputPath, data };
export const appendFileInputs = {
  connection,
  outputPath: outputPathAppend,
  data: dataAppend,
};
