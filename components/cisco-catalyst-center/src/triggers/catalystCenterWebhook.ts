import { trigger, util } from "@prismatic-io/spectral";
import { WEBHOOK_SECRET_HEADER } from "../constants";
import { catalystCenterWebhookExamplePayload } from "../examplePayloads/assurance";
import { catalystCenterWebhookInputs } from "../inputs";
import { secretsMatch } from "../utils";

export const catalystCenterWebhook = trigger({
  display: {
    label: "Webhook",
    description:
      "Receive events pushed from Catalyst Center. Catalyst Center does not sign webhook payloads, so authenticity is established with a shared secret sent on a custom header, configured on the webhook destination in Catalyst Center.",
  },
  inputs: catalystCenterWebhookInputs,
  examplePayload: catalystCenterWebhookExamplePayload,
  synchronousResponseSupport: "invalid",
  scheduleSupport: "invalid",
  perform: async (context, payload, { secretHeaderName, secretValue }) => {
    if (context.isSimulatedTestExecution) {
      return { payload };
    }

    if (!secretValue) {
      return { payload };
    }

    const headers = util.types.lowerCaseHeaders(payload.headers);
    const headerName = (
      secretHeaderName || WEBHOOK_SECRET_HEADER
    ).toLowerCase();
    const received = util.types.toString(headers[headerName]);

    if (!received || !secretsMatch(received, secretValue)) {
      throw new Error(
        `The ${secretHeaderName || WEBHOOK_SECRET_HEADER} header did not carry the expected secret. Rejecting payload.`,
      );
    }

    return { payload };
  },
});
