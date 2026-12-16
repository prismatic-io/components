import { input, util } from "@prismatic-io/spectral";
import { jsonInputClean } from "../util";
import { connectionInput } from "./common";

const resource = input({
  label: "Resource",
  type: "string",
  clean: util.types.toString,
  comments:
    "The resource name for which the policy is being requested. See [Resource Names](https://google.aip.dev/122) for more information.",
  required: true,
  example: "projects/my-project/topics/my-topic",
  placeholder: "Enter resource name",
});

const requestedPolicyVersion = input({
  label: "Requested Policy Version",
  type: "string",
  clean: util.types.toInt,
  comments:
    "The maximum policy version to use for formatting the policy. Valid values are 0, 1, and 3. Policies with conditional bindings must use version 3.",
  required: false,
  example: "3",
  placeholder: "Enter policy version (0, 1, or 3)",
});

const policy = input({
  label: "Policy",
  type: "code",
  language: "json",
  placeholder: "Enter Policy JSON",
  comments:
    "The complete IAM policy to apply to the resource. See [Policy](https://docs.cloud.google.com/pubsub/docs/reference/rest/v1/Policy) for more information.",
  example: JSON.stringify(
    {
      bindings: [
        {
          role: "roles/pubsub.publisher",
          members: ["serviceAccount:my-service@my-project.iam.gserviceaccount.com"],
        },
      ],
      version: 1,
    },
    null,
    2,
  ),
  clean: jsonInputClean,
  required: true,
});

export const getPolicyInputs = {
  connectionInput,
  resource,
  requestedPolicyVersion,
};

export const setPolicyInputs = {
  connectionInput,
  resource,
  policy,
};
