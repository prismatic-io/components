import { action } from "@prismatic-io/spectral";
import { sendRawRequest } from "@prismatic-io/spectral/dist/clients/http";
import { createClient, resolveBaseUrl } from "../../client";
import { rawRequestInputs } from "../../inputs";
import { rawRequestExamplePayload } from "../../examplePayloads";

export const rawRequest = action({
  display: {
    label: "Raw Request",
    description: "Send a raw HTTP request to the CrowdStrike Falcon API",
  },
  inputs: rawRequestInputs,
  performSafety: "notAllowed",
  perform: async (context, { connection, ...params }) => {
    const client = await createClient(connection, context.debug.enabled);
    const { data } = await sendRawRequest(
      resolveBaseUrl(connection),
      { ...params, debugRequest: context.debug.enabled },
      (client.defaults?.headers ?? {}) as unknown as Record<string, string>,
    );

    return { data };
  },
  examplePayload: rawRequestExamplePayload,
});
