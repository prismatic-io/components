import { action, PerformSafety } from "@prismatic-io/spectral";
import { moveFileInputs } from "../../inputs";
import { getSftpClient } from "../../client";
import { moveFileExamplePayload } from "../../examplePayloads";

const moveFile = action({
  display: {
    label: "Move File",
    description: "Moves a file on an SFTP server.",
  },
  perform: async (context, { connection, sourcePath, destinationPath }) => {
    const sftp = await getSftpClient(connection, context.debug.enabled);

    try {
      await sftp.rename(sourcePath, destinationPath);
    } finally {
      await sftp.end();
    }

    return null;
  },
  performSafety: PerformSafety.NOT_ALLOWED,
  examplePerform: async () => null,
  inputs: moveFileInputs,
  examplePayload: moveFileExamplePayload,
});

export default moveFile;
