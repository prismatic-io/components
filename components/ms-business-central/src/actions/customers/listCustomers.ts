import { action, outputSchema } from "@prismatic-io/spectral";
import { listCustomersOutputSchema } from "../../outputSchemas";
import { getMsBusinessCentralClient } from "../../client";
import { listCustomersExamplePayload } from "../../examplePayloads";
import { paginateResults } from "ms-utils";
import { listCustomersInputs } from "../../inputs";

export const listCustomers = action({
  outputSchema: outputSchema({ type: "actionOutput", schema: listCustomersOutputSchema }),
  display: {
    label: "List Customers",
    description:
      "Retrieve the properties and relationships of all customer objects in the Business Central organization.",
  },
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

    return await paginateResults<(typeof listCustomersExamplePayload)["data"]["value"][number]>({
      client,
      endpoint: `/companies(${companyId})/customers`,
      params,
      fetchAll,
      pageSize: odataQueryParams?.$top,
    });
  },
  examplePerform: async () => listCustomersExamplePayload,
  inputs: listCustomersInputs,
  examplePayload: listCustomersExamplePayload,
});
