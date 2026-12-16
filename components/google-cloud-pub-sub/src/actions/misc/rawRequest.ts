import { action } from "@prismatic-io/spectral";
import { sendRawRequest } from "@prismatic-io/spectral/http";
import { getAccessToken } from "../../client";
import { PUBSUB_BASE_URL } from "../../constants";
import { rawRequestExamplePayload } from "../../examplePayloads";
import { rawRequestInputs } from "../../inputs";

export const rawRequest = action({
  display: {
    label: "Raw Request",
    description: "Send raw HTTP request to Google Cloud Pub/Sub.",
  },
  inputs: rawRequestInputs,
  examplePayload: rawRequestExamplePayload,
  performSafety: "notAllowed",
  perform: async (context, { connection, version, ...rawRequestInputs }) => {
    const url = `${PUBSUB_BASE_URL}/${version}`;
    const token = await getAccessToken(connection);
    const { data } = await sendRawRequest(
      url,
      { ...rawRequestInputs, debugRequest: context.debug.enabled },
      {
        Authorization: `Bearer ${token}`,
      },
    );
    return { data };
  },
});
