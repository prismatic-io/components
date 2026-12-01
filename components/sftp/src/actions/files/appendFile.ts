import { action, PerformSafety } from "@prismatic-io/spectral";
import { appendFileInputs } from "../../inputs";
import { getSftpClient } from "../../client";
import { appendFileExamplePayload } from "../../examplePayloads";

const appendFile = action({
  display: {
    label: "Append File",
    description: "Appends data to an existing file on an SFTP server.",
  },
  perform: async (context, { connection, data, outputPath }) => {
    const sftp = await getSftpClient(connection, context.debug.enabled);
    try {
      await sftp.append(data, outputPath);
      return { data: `Appended data to ${outputPath}` };
    } finally {
      await sftp.end();
    }
  },
  performSafety: PerformSafety.NOT_ALLOWED,
  examplePerform: async (_context, { outputPath }) => ({
    data: `Appended data to ${outputPath}`,
  }),
  inputs: appendFileInputs,
  examplePayload: appendFileExamplePayload,
});

export default appendFile;
