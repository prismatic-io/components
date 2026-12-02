import { action } from "@prismatic-io/spectral";
import { sendRawRequest } from "@prismatic-io/spectral/http";
import { getConnectionDetails } from "../../client";
import { rawRequestInputs } from "../../inputs";

export const rawRequest = action({
  display: {
    label: "Raw Request",
    description: "Send a raw HTTP request to Microsoft's Business Central API.",
  },
  performSafety: "notAllowed",
  perform: async (context, { connection, ...httpClientInputs }) => {
    const { baseUrl, headers } = getConnectionDetails(connection);

    const { data } = await sendRawRequest(
      baseUrl,
      {
        ...httpClientInputs,
        debugRequest: context.debug.enabled,
      },
      headers,
    );

    return { data };
  },
  inputs: rawRequestInputs,
});
