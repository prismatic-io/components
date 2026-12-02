import { action, outputSchema } from "@prismatic-io/spectral";
import { listSalesInvoicesOutputSchema } from "../../outputSchemas";
import { getMsBusinessCentralClient } from "../../client";
import { listSalesInvoicesExamplePayload } from "../../examplePayloads";
import { paginateResults } from "ms-utils";
import { listSalesInvoicesInputs } from "../../inputs";

export const listSalesInvoices = action({
  outputSchema: outputSchema({ type: "actionOutput", schema: listSalesInvoicesOutputSchema }),
  display: {
    label: "List Sales Invoices",
    description: "List all sales invoice objects in the Business Central organization.",
  },
  performSafety: "notAllowed",
  perform: async (context, { companyId, connection, fetchAll, odataQueryParams }) => {
    const client = getMsBusinessCentralClient(connection, context, context.debug.enabled);
    const params = {
      $orderBy: odataQueryParams?.$orderBy,
      $format: odataQueryParams?.$format,
      $expand: odataQueryParams?.$expand,
      $count: odataQueryParams?.$count,
      $filter: odataQueryParams?.$filter,
      $skipToken: odataQueryParams?.$skipToken,
      $skip: odataQueryParams?.$skip,
      $search: odataQueryParams?.$search,
      $select: odataQueryParams?.$select,
    };

    return await paginateResults<(typeof listSalesInvoicesExamplePayload)["data"]["value"][number]>(
      {
        client,
        endpoint: `/companies(${companyId})/salesInvoices`,
        params,
        fetchAll,
        pageSize: odataQueryParams?.$top,
      },
    );
  },
  examplePerform: async () => listSalesInvoicesExamplePayload,
  inputs: listSalesInvoicesInputs,
  examplePayload: listSalesInvoicesExamplePayload,
});
