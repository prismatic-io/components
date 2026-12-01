import { basename } from "node:path";
import * as mime from "mime-types";
import { action, PerformSafety } from "@prismatic-io/spectral";
import { readFileInputs } from "../../inputs";
import { getSftpClient } from "../../client";
import { readFileExamplePayload } from "../../examplePayloads";

const readFile = action({
  display: {
    label: "Read File",
    description: "Reads a file from an SFTP server.",
  },
  perform: async (context, { connection, inputPath, returnBuffer }) => {
    const sftp = await getSftpClient(connection, context.debug.enabled);

    try {
      const inputData = await sftp.get(inputPath);
      return {
        data: inputData,
        contentType: returnBuffer
          ? mime.types.bin
          : mime.lookup(basename(inputPath)) || mime.types.bin,
      };
    } finally {
      await sftp.end();
    }
  },
  performSafety: PerformSafety.SAFE,
  inputs: readFileInputs,
  examplePayload: readFileExamplePayload,
});

export default readFile;
