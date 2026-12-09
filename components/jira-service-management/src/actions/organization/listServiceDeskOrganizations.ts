import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { listServiceDeskOrganizationsExamplePayload } from "../../examplePayloads";
import { listServiceDeskOrganizationsInputs } from "../../inputs";
import { listServiceDeskOrganizationsOutputSchema } from "../../outputSchemas";
import type { Organization } from "../../types";
import { getPaginatedData } from "../../util";

export const listServiceDeskOrganizations = action({
  display: {
    label: "List Service Desk Organizations",
    description: "Returns organizations linked to a service desk.",
  },
  inputs: listServiceDeskOrganizationsInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: listServiceDeskOrganizationsOutputSchema,
  }),
  performSafety: "notAllowed",
  perform: async (
    context,
    { connection, serviceDeskId, pagination, fetchAll },
  ) => {
    const { client } = await createClient(connection, context.debug.enabled);
    const { data } = await getPaginatedData<Organization>(
      client,
      `/servicedesk/${serviceDeskId}/organization`,
      fetchAll,
      { params: { start: pagination.start, limit: pagination.limit } },
    );
    return { data };
  },
  examplePerform: async () => listServiceDeskOrganizationsExamplePayload,
  examplePayload: listServiceDeskOrganizationsExamplePayload,
});
