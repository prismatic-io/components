import { action, outputSchema } from "@prismatic-io/spectral";
import { FALCON_HOST_ACTION_NAME } from "../../constants";
import { unhideHostExamplePayload } from "../../examplePayloads/hosts";
import { unhideHostInputs } from "../../inputs";
import { hostActionOutputSchema } from "../../outputSchemas";
import {
  buildHostActionExample,
  postHostAction,
  requireNonEmptyList,
} from "../../utils";

export const unhideHost = action({
  display: {
    label: "Unhide Host",
    description: "Restore previously hidden hosts to the Falcon console",
  },
  inputs: unhideHostInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: hostActionOutputSchema,
  }),
  performSafety: "notAllowed",
  perform: async (context, params) => {
    requireNonEmptyList(params.hostIds, unhideHostInputs.hostIds.label);

    return {
      data: await postHostAction(
        params.connection,
        context.debug.enabled,
        FALCON_HOST_ACTION_NAME.UNHIDE_HOST,
        params.hostIds,
      ),
    };
  },
  examplePerform: async (_context, params) =>
    buildHostActionExample(unhideHostExamplePayload, params.hostIds),
  examplePayload: unhideHostExamplePayload,
});
