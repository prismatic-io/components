import { action } from "@prismatic-io/spectral";
import { sendRawRequest } from "@prismatic-io/spectral/http";
import { rawRequestInputs } from "../../inputs";
import {
  getAppSecretProofParams,
  getAuthHeaders,
  getBaseUrl,
  validateConnection,
} from "../../util";

export const rawRequest = action({
  display: {
    label: "Raw Request",
    description: "Send raw HTTP request to Meta Ads.",
  },
  perform: async (
    context,
    { connection, version, pageAccessToken, ...httpClientInputs },
  ) => {
    validateConnection(connection);
    const baseUrl = getBaseUrl(version);
    const proofParams = getAppSecretProofParams(
      connection,
      pageAccessToken || undefined,
    );
    const useProof = Object.keys(proofParams).length > 0;
    const headers = useProof
      ? {}
      : pageAccessToken
        ? { Authorization: `Bearer ${pageAccessToken}` }
        : getAuthHeaders(connection);
    const proofQueryParams = Object.entries(proofParams).map(
      ([key, value]) => ({ key, value }),
    );
    const queryParams = [
      ...proofQueryParams,
      ...((httpClientInputs.queryParams as { key: string; value: string }[]) ||
        []),
    ];
    const { data } = await sendRawRequest(
      baseUrl,
      {
        ...httpClientInputs,
        queryParams,
        debugRequest: context.debug.enabled,
      },
      headers,
    );

    return { data };
  },
  inputs: rawRequestInputs,
});
