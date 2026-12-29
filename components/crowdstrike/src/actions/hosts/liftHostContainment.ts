import { action, outputSchema } from "@prismatic-io/spectral";
import { FALCON_HOST_ACTION_NAME } from "../../constants";
import { liftHostContainmentExamplePayload } from "../../examplePayloads/hosts";
import { liftHostContainmentInputs } from "../../inputs";
import { hostActionOutputSchema } from "../../outputSchemas";
import {
  buildHostActionExample,
  postHostAction,
  requireNonEmptyList,
} from "../../utils";

export const liftHostContainment = action({
  display: {
    label: "Lift Host Containment",
    description: "Restore normal network access to contained hosts",
  },
  inputs: liftHostContainmentInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: hostActionOutputSchema,
  }),
  performSafety: "notAllowed",
  perform: async (context, params) => {
    requireNonEmptyList(
      params.hostIds,
      liftHostContainmentInputs.hostIds.label,
    );

    return {
      data: await postHostAction(
        params.connection,
        context.debug.enabled,
        FALCON_HOST_ACTION_NAME.LIFT_CONTAINMENT,
        params.hostIds,
      ),
    };
  },
  examplePerform: async (_context, params) =>
    buildHostActionExample(liftHostContainmentExamplePayload, params.hostIds),
  examplePayload: liftHostContainmentExamplePayload,
});
