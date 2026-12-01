import { action, PerformSafety } from "@prismatic-io/spectral";
import { deleteFileInputs } from "../../inputs";
import { getSftpClient } from "../../client";
import { deleteFileExamplePayload } from "../../examplePayloads";

const deleteFile = action({
  display: {
    label: "Delete File",
    description: "Deletes a file from an SFTP server.",
  },
  perform: async (context, { connection, path }) => {
    const sftp = await getSftpClient(connection, context.debug.enabled);
    try {
      await sftp.delete(path);
    } finally {
      await sftp.end();
    }

    return null;
  },
  performSafety: PerformSafety.NOT_ALLOWED,
  examplePerform: async () => null,
  inputs: deleteFileInputs,
  examplePayload: deleteFileExamplePayload,
});

export default deleteFile;
