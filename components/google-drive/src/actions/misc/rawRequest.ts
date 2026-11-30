import { action, util } from "@prismatic-io/spectral";
import { handleErrors, sendRawRequest } from "@prismatic-io/spectral/http";
import { rawRequestInputs } from "../../inputs";
import { rawRequestExamplePayload } from "../../examplePayloads";
import { getToken } from "../../util";

const rawRequest = action({
  display: {
    label: "Raw Request",
    description: "Send raw HTTP request to Google Drive",
  },
  inputs: rawRequestInputs,
  performSafety: "notAllowed",
  perform: async (context, { connection, ...requestParams }) => {
    const token = getToken(connection);
    try {
      const { data } = await sendRawRequest(
        "https://www.googleapis.com/drive/v3",
        { ...requestParams, debugRequest: context.debug.enabled },
        {
          Authorization: `Bearer ${token}`,
        },
      );
      return { data };
    } catch (error) {
      throw new Error(util.types.toJSON(handleErrors(error)));
    }
  },
  examplePayload: rawRequestExamplePayload,
});

export default rawRequest;
