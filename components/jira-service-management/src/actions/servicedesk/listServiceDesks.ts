import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { listServiceDesksExamplePayload } from "../../examplePayloads";
import { listServiceDesksInputs } from "../../inputs";
import { listServiceDesksOutputSchema } from "../../outputSchemas";
import type { ServiceDesk } from "../../types";
import { getPaginatedData } from "../../util";

export const listServiceDesks = action({
  display: {
    label: "List Service Desks",
    description:
      "Returns all service desks in the Jira Service Management instance.",
  },
  inputs: listServiceDesksInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: listServiceDesksOutputSchema,
  }),
  performSafety: "notAllowed",
  perform: async (context, { connection, pagination, fetchAll }) => {
    const { client } = await createClient(connection, context.debug.enabled);
    const { data } = await getPaginatedData<ServiceDesk>(
      client,
      "/servicedesk",
      fetchAll,
      { params: { start: pagination.start, limit: pagination.limit } },
    );
    return { data };
  },
  examplePerform: async () => listServiceDesksExamplePayload,
  examplePayload: listServiceDesksExamplePayload,
});
