import { action, util } from "@prismatic-io/spectral";
import { createRawRequestClient } from "../../client";
import { rawRequestExamplePayload } from "../../examplePayloads/misc";
import { rawRequestInputs } from "../../inputs";
import { buildRawRequestBody } from "../../utils";

export const rawRequest = action({
  display: {
    label: "Raw Request",
    description:
      "Send a raw HTTP request to the Catalyst Center API. Use this to reach endpoints this component does not implement as a dedicated action.",
  },
  inputs: rawRequestInputs,
  performSafety: "notAllowed",
  perform: async (
    { debug: { enabled: debug } },
    {
      connection,
      method,
      url,
      data,
      formData,
      fileData,
      fileDataFileNames,
      queryParams,
      headers,
      responseType,
      timeout,
      maxRetries,
      retryDelayMS,
      retryAllErrors,
      useExponentialBackoff,
    },
  ) => {
    const body = buildRawRequestBody(
      data,
      formData,
      fileData,
      fileDataFileNames,
    );

    const { client, authHeaders } = await createRawRequestClient(
      connection,
      {
        responseType,
        timeout,
        retryConfig: {
          retries: maxRetries,
          retryDelay: retryDelayMS,
          retryAllErrors,
          useExponentialBackoff,
        },
      },
      debug,
    );

    const response = await client.request({
      method,
      url,
      headers: {
        ...util.types.keyValPairListToObject(headers),
        ...authHeaders,
      },
      params: util.types.keyValPairListToObject(queryParams),
      data: body || undefined,
    });

    return { data: response.data };
  },
  examplePayload: rawRequestExamplePayload,
});
