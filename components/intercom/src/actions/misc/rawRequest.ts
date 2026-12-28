import { action, util } from "@prismatic-io/spectral";
import { sendRawRequest } from "@prismatic-io/spectral/http";
import { getBaseUrl, getRequestHeaders } from "../../client";
import { API_VERSION_HEADER } from "../../constants";
import { rawRequestInputs } from "../../inputs";

export const rawRequest = action({
  display: {
    label: "Raw Request",
    description: "Send a raw request to Intercom.",
  },
  performSafety: "notAllowed",
  perform: async (context, { connection, ...rawRequestInputs }) => {
    const {
      headers: requestHeaders = [],
      formData = [],
      fileData = [],
    } = rawRequestInputs;
    const headers = getRequestHeaders(connection);
    const isApiVersionHeader = ({ key }: { key: string }): boolean =>
      key.toLowerCase() === API_VERSION_HEADER.toLowerCase();
    const requestApiVersion = util.types
      .toString(requestHeaders.find(isApiVersionHeader)?.value)
      .trim();
    if (requestApiVersion) {
      headers[API_VERSION_HEADER] = requestApiVersion;
    }

    const hasFormData = formData.length > 0 || fileData.length > 0;
    if (!hasFormData) {
      headers["Content-Type"] = "application/json";
    }

    const { data } = await sendRawRequest(
      getBaseUrl(connection),
      {
        ...rawRequestInputs,
        headers: requestHeaders.filter((header) => !isApiVersionHeader(header)),
        debugRequest: context.debug.enabled,
      },
      headers,
    );

    return { data };
  },
  inputs: rawRequestInputs,
});
