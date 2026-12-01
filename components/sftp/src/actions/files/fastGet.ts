import { basename } from "node:path";
import { promises } from "node:fs";
import * as mime from "mime-types";
import { action, PerformSafety } from "@prismatic-io/spectral";
import { fastGetInputs } from "../../inputs";
import { getSftpClient } from "../../client";
import { fastGetExamplePayload } from "../../examplePayloads";

const fastGet = action({
  display: {
    label: "Fast Get",
    description:
      "Reads a file from an SFTP server using parallel reads for faster transfers.",
  },
  perform: async (
    context,
    { connection, inputPath, returnBuffer, detectContentType },
  ) => {
    const sftp = await getSftpClient(connection, context.debug.enabled);

    try {
      const fileName = basename(inputPath);
      const localPath = `/tmp/${fileName}`;
      await sftp.fastGet(inputPath, localPath);

      return {
        data: await promises.readFile(localPath),
        contentType:
          detectContentType && !returnBuffer
            ? mime.lookup(fileName) || mime.types.bin
            : mime.types.bin,
      };
    } finally {
      await sftp.end();
    }
  },
  performSafety: PerformSafety.SAFE,
  inputs: fastGetInputs,
  examplePayload: fastGetExamplePayload,
});

export default fastGet;
