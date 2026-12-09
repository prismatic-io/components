import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { listApprovalsExamplePayload } from "../../examplePayloads";
import { listApprovalsInputs } from "../../inputs";
import { listApprovalsOutputSchema } from "../../outputSchemas";
import type { Approval } from "../../types";
import { getPaginatedData } from "../../util";

export const listApprovals = action({
  display: {
    label: "List Approvals",
    description: "Returns the approvals for a service request.",
  },
  inputs: listApprovalsInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: listApprovalsOutputSchema,
  }),
  performSafety: "notAllowed",
  perform: async (
    context,
    { connection, issueIdOrKey, pagination, fetchAll },
  ) => {
    const { client } = await createClient(connection, context.debug.enabled);
    const { data } = await getPaginatedData<Approval>(
      client,
      `/request/${issueIdOrKey}/approval`,
      fetchAll,
      { params: { start: pagination.start, limit: pagination.limit } },
    );
    return { data };
  },
  examplePerform: async () => listApprovalsExamplePayload,
  examplePayload: listApprovalsExamplePayload,
});
