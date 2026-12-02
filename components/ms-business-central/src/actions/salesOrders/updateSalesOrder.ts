import { action, outputSchema } from "@prismatic-io/spectral";
import { updateSalesOrderOutputSchema } from "../../outputSchemas";
import { getMsBusinessCentralClient } from "../../client";
import { IF_MATCH_ANY } from "../../constants";
import { createSalesOrderExamplePayload } from "../../examplePayloads";
import { updateSalesOrderInputs } from "../../inputs";
import type { SalesOrder } from "../../types";

export const updateSalesOrder = action({
  outputSchema: outputSchema({ type: "actionOutput", schema: updateSalesOrderOutputSchema }),
  display: {
    label: "Update Sales Order",
    description: "Updates a sales order object in the Business Central organization.",
  },
  performSafety: "notAllowed",
  perform: async (
    context,
    {
      additionalProperties,

      email,
      sellToAddressLine1,
      shipToAddressLine1,
      shipToName,
      customerNumber,
      billToCustomerId,
      currencyCode,
      customerId,
      companyId,
      connection,
      salesOrderId,
    },
  ) => {
    const client = getMsBusinessCentralClient(connection, context, context.debug.enabled);
    const payload = {
      ...additionalProperties,
      email,
      sellToAddressLine1,
      shipToAddressLine1,
      shipToName,
      customerNumber,
      billToCustomerId,
      currencyCode,
      customerId,
    };

    const { data } = await client.patch<SalesOrder>(
      `/companies(${companyId})/salesOrders(${salesOrderId})`,
      payload,
      {
        headers: IF_MATCH_ANY,
      },
    );

    return { data };
  },
  examplePerform: async () => createSalesOrderExamplePayload,
  inputs: updateSalesOrderInputs,
  examplePayload: createSalesOrderExamplePayload,
});
