import { action } from "@prismatic-io/spectral";
import { getOneDriveClient } from "../../client";
import { downloadFileExamplePayload } from "../../examplePayloads";
import { downloadFileInputs } from "../../inputs";
import { handleErrors, rootItemPath } from "../../util";

export const downloadFile = action({
  display: {
    label: "Download File",
    description: "Downloads a file from the current user's drive.",
  },
  inputs: downloadFileInputs,
  performSafety: "notAllowed",
  perform: async (context, { connection, fileLocation, timeout }) => {
    const client = getOneDriveClient(
      connection,
      context.debug.enabled,
      timeout,
    );

    const metadata = await handleErrors(
      client.get<{ file: { mimeType: string } }>(rootItemPath(fileLocation)),
    );

    const data = Buffer.from(
      await handleErrors(
        client.get(`${rootItemPath(fileLocation)}:/content`, {
          responseType: "arraybuffer",
        }),
      ),
    );

    return {
      data,
      contentType: metadata.file.mimeType,
    };
  },
  examplePerform: async () => downloadFileExamplePayload,
  examplePayload: downloadFileExamplePayload,
});
