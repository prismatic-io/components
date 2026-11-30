import { action } from "@prismatic-io/spectral";
import { sendRawRequest } from "@prismatic-io/spectral/http";
import { graphBaseUrl } from "../../client";
import { rawRequestExamplePayload } from "../../examplePayloads";
import { rawRequestInputs } from "../../inputs";
import { getAccessToken } from "../../util";

export const rawRequest = action({
  display: {
    label: "Raw Request",
    description: "Send raw HTTP request to Microsoft SharePoint.",
  },
  performSafety: "notAllowed",
  perform: async (
    { debug: { enabled: debug } },
    { connection, includeFullResponse, ...httpClientInputs },
  ) => {
    const baseUrl = graphBaseUrl(connection);
    const token = await getAccessToken(connection);
    const headers = {
      Authorization: `Bearer ${token}`,
    };
    const response = await sendRawRequest(
      baseUrl,
      {
        ...httpClientInputs,
        debugRequest: debug,
      },
      headers,
    );
    if (includeFullResponse) {
      const { data, status, headers: responseHeaders } = response;
      return { data: { data, status, headers: responseHeaders } };
    }
    return { data: response.data };
  },
  inputs: rawRequestInputs,
  examplePayload: rawRequestExamplePayload,
});
