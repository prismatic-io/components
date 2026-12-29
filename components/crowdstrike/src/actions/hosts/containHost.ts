import { action, outputSchema } from "@prismatic-io/spectral";
import { FALCON_HOST_ACTION_NAME } from "../../constants";
import { containHostExamplePayload } from "../../examplePayloads/hosts";
import { containHostInputs } from "../../inputs";
import { hostActionOutputSchema } from "../../outputSchemas";
import {
  buildHostActionExample,
  postHostAction,
  requireNonEmptyList,
} from "../../utils";

export const containHost = action({
  display: {
    label: "Contain Host",
    description:
      "Network contain hosts so they can only reach the CrowdStrike cloud",
  },
  inputs: containHostInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: hostActionOutputSchema,
  }),
  performSafety: "notAllowed",
  perform: async (context, params) => {
    requireNonEmptyList(params.hostIds, containHostInputs.hostIds.label);

    return {
      data: await postHostAction(
        params.connection,
        context.debug.enabled,
        FALCON_HOST_ACTION_NAME.CONTAIN,
        params.hostIds,
      ),
    };
  },
  examplePerform: async (_context, params) =>
    buildHostActionExample(containHostExamplePayload, params.hostIds),
  examplePayload: containHostExamplePayload,
});
