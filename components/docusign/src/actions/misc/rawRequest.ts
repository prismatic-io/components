import { action } from "@prismatic-io/spectral";
import { sendRawRequest } from "@prismatic-io/spectral/http";
import { rawRequestInputs } from "../../inputs";
import { getAuthHeader, getBaseUrl } from "../../client";

export const rawRequest = action({
  display: {
    label: "Raw Request",
    description: "Sends a raw HTTP request to DocuSign.",
  },
  inputs: rawRequestInputs,
  performSafety: "notAllowed",
  perform: async (_context, { connection, ...httpClientInputs }) => {
    const { data } = await sendRawRequest(
      await getBaseUrl(connection, false),
      httpClientInputs,
      { Authorization: getAuthHeader(connection) },
    );
    return { data };
  },
});
