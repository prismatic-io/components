import { input } from "@prismatic-io/spectral";
import { toOptionalString } from "../util";

const pushAudience = input({
  label: "Push Token Audience",
  type: "string",
  required: false,
  clean: toOptionalString,
  comments:
    "When set, verifies the signed token Google attaches to each push request and rejects requests whose token is missing, invalid, or issued for a different audience. Must match the audience configured on the push subscription. Leave blank to accept push requests without verification. See [Authenticate push subscriptions](https://docs.cloud.google.com/pubsub/docs/authenticate-push-subscriptions) for more information.",
  example: "https://example.com/push-endpoint",
  placeholder: "Enter push token audience",
});

const pushServiceAccountEmail = input({
  label: "Push Service Account Email",
  type: "string",
  required: false,
  clean: toOptionalString,
  comments:
    "When set, verifies the signed token Google attaches to each push request and rejects requests that were not signed for this service account. Must match the service account configured on the push subscription. Use together with Push Token Audience: without an audience, a token this service account signed for any other endpoint is also accepted. Leave blank to skip this check.",
  example: "push-auth@my-project.iam.gserviceaccount.com",
  placeholder: "Enter service account email",
});

export const myTriggerInputs = {
  pushAudience,
  pushServiceAccountEmail,
};
