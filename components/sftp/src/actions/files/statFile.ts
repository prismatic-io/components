import { action, PerformSafety } from "@prismatic-io/spectral";
import { statFileInputs } from "../../inputs";
import { getSftpClient } from "../../client";
import { statFileExamplePayload } from "../../examplePayloads";
import type { FileStats } from "../../types";

const statFile = action({
  display: {
    label: "Stat File",
    description: "Retrieves statistics about a file on an SFTP server.",
  },
  perform: async (context, { connection, inputPath }) => {
    const sftp = await getSftpClient(connection, context.debug.enabled);

    try {
      const statData: FileStats = await sftp.stat(inputPath);
      return {
        data: statData,
      };
    } finally {
      await sftp.end();
    }
  },
  performSafety: PerformSafety.SAFE,
  inputs: statFileInputs,
  examplePayload: statFileExamplePayload,
});

export default statFile;
