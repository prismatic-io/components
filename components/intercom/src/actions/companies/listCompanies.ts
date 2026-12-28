import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { listCompaniesExamplePayload } from "../../examplePayloads/companies";
import { listCompaniesInputs } from "../../inputs";
import { listCompaniesOutputSchema } from "../../outputSchemas";
import type { Company } from "../../types";
import { paginateRecords } from "../../util";

export const listCompanies = action({
  display: {
    label: "List Companies",
    description: "Page through all Companies.",
  },
  inputs: listCompaniesInputs,
  performSafety: "notAllowed",
  perform: async (
    context,
    {
      connection,
      order,
      pagination,
      fetchAll,
      companyId,
      companyName,
      tagId,
      segmentId,
    },
  ) => {
    const client = createClient(connection, context.debug.enabled);
    const data = await paginateRecords<Company>(
      client,
      {
        company_id: companyId,
        name: companyName,
        tag_id: tagId,
        segment_id: segmentId,
        order,
        page: pagination?.page,
        per_page: pagination?.perPage,
        starting_after: pagination?.startingAfter,
      },
      fetchAll,
      "/companies",
    );
    return {
      data,
    };
  },
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: listCompaniesOutputSchema,
  }),
  examplePerform: async () => listCompaniesExamplePayload,
  examplePayload: listCompaniesExamplePayload,
});
