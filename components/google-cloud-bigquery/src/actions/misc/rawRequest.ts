import { action, util } from "@prismatic-io/spectral";
import { sendRawRequest } from "@prismatic-io/spectral/http";
import { rawRequestExamplePayload } from "../../examplePayloads";
import { rawRequestInputs } from "../../inputs";

export const rawRequest = action({
  display: {
    label: "Raw Request",
    description: "Sends a raw HTTP request to Google Cloud BigQuery.",
  },
  examplePayload: rawRequestExamplePayload,
  inputs: rawRequestInputs,
  performSafety: "notAllowed",
  perform: async (context, { connection, version, ...rawRequestInputs }) => {
    const url = `https://bigquery.googleapis.com/bigquery/${version}`;
    const token = util.types.toString(connection.token?.access_token);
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
