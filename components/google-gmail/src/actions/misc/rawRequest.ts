import { action, util } from "@prismatic-io/spectral";
import { rawRequestInputs } from "../../inputs";
import { getToken } from "../../client";
import { handleErrors, sendRawRequest } from "@prismatic-io/spectral/http";
import { rawRequestExamplePayload } from "../../examplePayloads";

export const rawRequest = action({
  display: {
    label: "Raw Request",
    description: "Send raw HTTP request to Google Gmail.",
  },
  inputs: rawRequestInputs,
  performSafety: "notAllowed",
  perform: async (context, { connection, ...rawRequestInputs }) => {
    const token = await getToken(connection);
    try {
      const { data } = await sendRawRequest(
        "https://gmail.googleapis.com/gmail",
        { ...rawRequestInputs, debugRequest: context.debug.enabled },
        { Authorization: `Bearer ${token}` },
      );
      return { data };
    } catch (error) {
      const handled = handleErrors(error);
      const serialized = util.types.toJSON(handled);
      throw new Error(serialized);
    }
  },
  examplePayload: rawRequestExamplePayload,
});
