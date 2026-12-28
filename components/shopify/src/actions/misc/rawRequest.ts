import { action, util } from "@prismatic-io/spectral";
import { sendRawRequest } from "@prismatic-io/spectral/http";
import { getConnectionHostname } from "../../client";
import { ADMIN_API_PATH, SHOPIFY_ACCESS_TOKEN_HEADER } from "../../constants";
import { rawRequestInputs as inputs } from "../../inputs";

export const rawRequest = action({
  display: {
    label: "Raw Request (Deprecated)",
    description:
      "Sends a raw HTTP request to Shopify. This version of the action uses REST and is being deprecated. Please replace this action with the Raw Request utilizing GraphQL.",
  },
  inputs,
  performSafety: "notAllowed",
  perform: async (_context, { connection, apiVersion, returnHeaders, ...httpClientInputs }) => {
    const shopifyHostname = getConnectionHostname(connection);
    const { data, headers } = await sendRawRequest(
      `https://${shopifyHostname}${ADMIN_API_PATH}/${apiVersion}`,
      httpClientInputs,
      {
        "Content-type": "application/json",
        [SHOPIFY_ACCESS_TOKEN_HEADER]: util.types.toString(
          connection.token?.access_token || connection.fields.adminApiAccessToken,
        ),
      },
    );

    if (returnHeaders) {
      return { data: { data, headers } };
    }

    return { data };
  },
});
