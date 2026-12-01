import { action, PerformSafety } from "@prismatic-io/spectral";
import { writeFileInputs } from "../../inputs";
import { getSftpClient } from "../../client";
import { writeFileExamplePayload } from "../../examplePayloads";

const writeFile = action({
  display: {
    label: "Write File",
    description: "Writes a file to an SFTP server.",
  },
  perform: async (context, { connection, data, outputPath }) => {
    const sftp = await getSftpClient(connection, context.debug.enabled);
    try {
      const result = await sftp.put(data, outputPath);
      return { data: result };
    } finally {
      await sftp.end();
    }
  },
  performSafety: PerformSafety.NOT_ALLOWED,
  examplePerform: async (_context, { outputPath }) => ({
    data: `Uploaded data stream to ${outputPath}`,
  }),
  inputs: writeFileInputs,
  examplePayload: writeFileExamplePayload,
});

export default writeFile;
