import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { listTransitionsExamplePayload } from "../../examplePayloads";
import { listTransitionsInputs } from "../../inputs";
import { listTransitionsOutputSchema } from "../../outputSchemas";
import type { Transition } from "../../types";
import { getPaginatedData } from "../../util";

export const listTransitions = action({
  display: {
    label: "List Transitions",
    description: "Returns available status transitions for a service request.",
  },
  inputs: listTransitionsInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: listTransitionsOutputSchema,
  }),
  performSafety: "notAllowed",
  perform: async (
    context,
    { connection, issueIdOrKey, pagination, fetchAll },
  ) => {
    const { client } = await createClient(connection, context.debug.enabled);
    const { data } = await getPaginatedData<Transition>(
      client,
      `/request/${issueIdOrKey}/transition`,
      fetchAll,
      { params: { start: pagination.start, limit: pagination.limit } },
    );
    return { data };
  },
  examplePerform: async () => listTransitionsExamplePayload,
  examplePayload: listTransitionsExamplePayload,
});
