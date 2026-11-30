import { action } from "@prismatic-io/spectral";
import { sendRawRequest } from "@prismatic-io/spectral/http";
import { rawRequestInputs } from "../../inputs";
import { parseConnection } from "../../client";

const rawRequest = action({
  display: {
    label: "Raw Request",
    description: "Send raw HTTP request to Mailchimp",
  },
  inputs: rawRequestInputs,
  performSafety: "notAllowed",
  perform: async (context, { connection, ...httpClientInputs }) => {
    const { baseUrl, basicAuth } = await parseConnection(connection);
    const { data } = await sendRawRequest(
      baseUrl,
      { ...httpClientInputs, debugRequest: context.debug.enabled },
      {
        Authorization: `Basic ${basicAuth}`,
      },
    );
    return { data };
  },
});

export default rawRequest;
