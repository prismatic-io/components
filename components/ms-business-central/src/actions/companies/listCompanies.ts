import { action, outputSchema } from "@prismatic-io/spectral";
import { listCompaniesOutputSchema } from "../../outputSchemas";
import { getMsBusinessCentralClient } from "../../client";
import { paginateResults } from "ms-utils";
import { listCompaniesInputs } from "../../inputs";
import { listCompaniesExamplePayload } from "../../examplePayloads";

export const listCompanies = action({
  outputSchema: outputSchema({ type: "actionOutput", schema: listCompaniesOutputSchema }),
  display: {
    label: "List Companies",
    description:
      "Retrieve the properties and relationships of companies in the Business Central organization.",
  },
  performSafety: "notAllowed",
  perform: async (context, { connection, fetchAll, odataQueryParams }) => {
    const client = getMsBusinessCentralClient(connection, context, context.debug.enabled);
    const params = {
      $count: odataQueryParams?.$count,
      $expand: odataQueryParams?.$expand,
      $format: odataQueryParams?.$format,
      $orderBy: odataQueryParams?.$orderBy,
      $search: odataQueryParams?.$search,
      $select: odataQueryParams?.$select,
      $skip: odataQueryParams?.$skip,
      $skipToken: odataQueryParams?.$skipToken,
      $filter: odataQueryParams?.$filter,
    };

    return await paginateResults<(typeof listCompaniesExamplePayload)["data"]["value"][number]>({
      client,
      endpoint: "/companies",
      params,
      fetchAll,
      pageSize: odataQueryParams?.$top,
    });
  },
  examplePerform: async () => listCompaniesExamplePayload,
  inputs: listCompaniesInputs,
  examplePayload: listCompaniesExamplePayload,
});
