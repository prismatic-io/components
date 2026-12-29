import { action, outputSchema } from "@prismatic-io/spectral";
import { FALCON_HOST_ACTION_NAME } from "../../constants";
import { hideHostExamplePayload } from "../../examplePayloads/hosts";
import { hideHostInputs } from "../../inputs";
import { hostActionOutputSchema } from "../../outputSchemas";
import {
  buildHostActionExample,
  postHostAction,
  requireNonEmptyList,
} from "../../utils";

export const hideHost = action({
  display: {
    label: "Hide Host",
    description:
      "Remove hosts from the Falcon console without uninstalling the sensor",
  },
  inputs: hideHostInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: hostActionOutputSchema,
  }),
  performSafety: "notAllowed",
  perform: async (context, params) => {
    requireNonEmptyList(params.hostIds, hideHostInputs.hostIds.label);

    return {
      data: await postHostAction(
        params.connection,
        context.debug.enabled,
        FALCON_HOST_ACTION_NAME.HIDE_HOST,
        params.hostIds,
      ),
    };
  },
  examplePerform: async (_context, params) =>
    buildHostActionExample(hideHostExamplePayload, params.hostIds),
  examplePayload: hideHostExamplePayload,
});
