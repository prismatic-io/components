import { action, PerformSafety } from "@prismatic-io/spectral";
import { getSftpClient } from "../../client";
import { createDirectoryInputs } from "../../inputs";
import { createDirectoryExamplePayload } from "../../examplePayloads";

const createDirectory = action({
  display: {
    label: "Create Directory",
    description:
      "Creates a new directory. When Include Subfolders is enabled, recursively creates any missing directories in the path.",
  },
  perform: async (context, { connection, path, recursive }) => {
    const sftp = await getSftpClient(connection, context.debug.enabled);

    try {
      const newDirectory = await sftp.mkdir(path, recursive);
      return {
        data: newDirectory,
      };
    } finally {
      await sftp.end();
    }
  },
  performSafety: PerformSafety.NOT_ALLOWED,
  examplePerform: async (_context, { path }) => ({
    data: path,
  }),
  inputs: createDirectoryInputs,
  examplePayload: createDirectoryExamplePayload,
});

export default createDirectory;
