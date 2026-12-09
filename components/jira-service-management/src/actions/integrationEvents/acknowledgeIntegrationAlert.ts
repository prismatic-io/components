import { action, outputSchema } from "@prismatic-io/spectral";
import { createOpsEventsClient } from "../../client";
import { acknowledgeIntegrationAlertExamplePayload } from "../../examplePayloads";
import { acknowledgeIntegrationAlertInputs } from "../../inputs";
import { acknowledgeIntegrationAlertOutputSchema } from "../../outputSchemas";

export const acknowledgeIntegrationAlert = action({
  display: {
    label: "Acknowledge Integration Alert",
    description:
      "Acknowledges an alert via the integration API. Returns an asynchronous request ID.",
  },
  inputs: acknowledgeIntegrationAlertInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: acknowledgeIntegrationAlertOutputSchema,
  }),
  performSafety: "notAllowed",
  perform: async (
    context,
    {
      connection,
      alertIdentifier,
      alertIdentifierType,
      alertUser,
      alertSource,
      alertNote,
    },
  ) => {
    const { client } = createOpsEventsClient(connection, context.debug.enabled);
    const body = {
      user: alertUser,
      source: alertSource,
      note: alertNote,
    };

    const { data } = await client.post(
      `/alerts/${encodeURIComponent(alertIdentifier)}/acknowledge`,
      body,
      { params: { identifierType: alertIdentifierType } },
    );
    return { data };
  },
  examplePerform: async () => acknowledgeIntegrationAlertExamplePayload,
  examplePayload: acknowledgeIntegrationAlertExamplePayload,
});
