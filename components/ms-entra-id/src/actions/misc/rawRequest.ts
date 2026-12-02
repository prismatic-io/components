import { action } from "@prismatic-io/spectral";
import { sendRawRequest } from "@prismatic-io/spectral/http";
import { API_URL } from "../../constants";
import { rawRequestInputs as inputs } from "../../inputs/misc";
import { getAccessToken, validateConnection } from "../../util";

export const rawRequest = action({
  display: {
    label: "Raw Request",
    description: "Send raw HTTP request to Microsoft Entra ID.",
  },
  performSafety: "notAllowed",
  perform: async (_context, { connection, ...httpClientInputs }) => {
    validateConnection(connection);
    const headers = {
      Authorization: `Bearer ${getAccessToken(connection)}`,
    };

    const { data } = await sendRawRequest(API_URL, httpClientInputs, headers);
    return { data };
  },
  inputs,
});
