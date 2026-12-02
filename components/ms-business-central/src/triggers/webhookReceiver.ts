import { type HttpResponse, trigger, util } from "@prismatic-io/spectral";
import { webhookReceiverExamplePayload } from "../examplePayloads";
import { webhookReceiverInputs } from "../inputs";

export const webhookReceiver = trigger({
  display: {
    label: "Manual Webhook",
    description:
      "Receive and validate webhook requests from Business Central for manually configured webhooks.",
  },
  scheduleSupport: "invalid",
  synchronousResponseSupport: "invalid",
  allowsBranching: false,
  examplePayload: webhookReceiverExamplePayload,
  perform: async (_context, payload) => {
    const rawValidationToken = payload.queryParameters?.validationToken;
    const validationToken = util.types.toString(rawValidationToken);

    const response: HttpResponse = {
      statusCode: 200,
      contentType: "text/plain; charset=utf-8",
      body: validationToken,
    };

    return Promise.resolve({ payload, response });
  },
  inputs: webhookReceiverInputs,
});
