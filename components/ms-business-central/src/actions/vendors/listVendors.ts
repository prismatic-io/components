import { action, outputSchema } from "@prismatic-io/spectral";
import { listVendorsOutputSchema } from "../../outputSchemas";
import { getMsBusinessCentralClient } from "../../client";
import { listVendorsExamplePayload } from "../../examplePayloads";
import { paginateResults } from "ms-utils";
import { listVendorsInputs } from "../../inputs";

export const listVendors = action({
  outputSchema: outputSchema({ type: "actionOutput", schema: listVendorsOutputSchema }),
  display: {
    label: "List Vendors",
    description: "Retrieve all vendors in the Business Central organization.",
  },
  inputs: listVendorsInputs,
  performSafety: "notAllowed",
  perform: async (context, { companyId, connection, fetchAll, odataQueryParams }) => {
    const client = getMsBusinessCentralClient(connection, context, context.debug.enabled);
    const params = {
      $search: odataQueryParams?.$search,
      $skip: odataQueryParams?.$skip,
      $skipToken: odataQueryParams?.$skipToken,
      $filter: odataQueryParams?.$filter,
      $count: odataQueryParams?.$count,
      $expand: odataQueryParams?.$expand,
      $format: odataQueryParams?.$format,
      $orderBy: odataQueryParams?.$orderBy,
      $select: odataQueryParams?.$select,
    };

    return await paginateResults<(typeof listVendorsExamplePayload)["data"]["value"][number]>({
      client,
      endpoint: `/companies(${companyId})/vendors`,
      params,
      fetchAll,
      pageSize: odataQueryParams?.$top,
    });
  },
  examplePerform: async () => listVendorsExamplePayload,
  examplePayload: listVendorsExamplePayload,
});
