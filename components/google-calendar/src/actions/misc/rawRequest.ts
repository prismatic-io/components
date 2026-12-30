import { action, util } from "@prismatic-io/spectral";
import { handleErrors, sendRawRequest } from "@prismatic-io/spectral/http";
import { getAccessToken } from "../../client";
import { rawRequestExamplePayload } from "../../examplePayloads";
import { rawRequestInputs } from "../../inputs";

export const rawRequest = action({
  display: {
    label: "Raw Request",
    description: "Send raw HTTP request to Google Calendar",
  },
  inputs: rawRequestInputs,
  examplePayload: rawRequestExamplePayload,
  performSafety: "notAllowed",
  perform: async (context, { connection, ...rawRequestInputs }) => {
    const accessToken = getAccessToken({ connection });
    try {
      const { data } = await sendRawRequest(
        "https://www.googleapis.com/calendar/v3",
        { ...rawRequestInputs, debugRequest: context.debug.enabled },
        { Authorization: `Bearer ${accessToken}` }
      );
      return { data };
    } catch (error) {
      const handled = handleErrors(error);
      const serialized = util.types.toJSON(handled);
      throw new Error(serialized);
    }
  },
});
