import { action, PerformSafety, util } from "@prismatic-io/spectral";
import { sendRawRequest } from "@prismatic-io/spectral/http";
import { rawRequestExamplePayload } from "../../examplePayloads";
import { rawRequestInputs } from "../../inputs";

const rawRequest = action({
  display: {
    label: "Raw Request",
    description:
      "Sends a raw HTTP request to the Azure OpenAI Service or OpenAI API.",
  },
  inputs: rawRequestInputs,
  perform: async (context, { connection, ...httpClientInputs }) => {
    let baseUrl = "https://api.openai.com";
    const {
      fields: { apiKey, organization },
    } = connection;

    if (!apiKey) throw new Error("API Key is required");
    if (!util.types.toBool(connection.fields.isOpenAIKey))
      baseUrl = `https://${organization}.openai.azure.com`;
    try {
      const { data } = await sendRawRequest(
        baseUrl,
        { ...httpClientInputs, debugRequest: context.debug.enabled },
        {
          Authorization: `Bearer ${util.types.toString(apiKey)}`,
          "OpenAI-Organization": util.types.toString(organization),
        },
      );
      return { data };
    } catch (err: unknown) {
      if (err instanceof Error) {
        throw new Error(err.message);
      }
      throw new Error("An error occurred while sending the request");
    }
  },
  examplePayload: rawRequestExamplePayload,
  performSafety: PerformSafety.NOT_ALLOWED,
});

export default { rawRequest };
