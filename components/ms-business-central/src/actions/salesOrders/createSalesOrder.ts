import { action, outputSchema } from "@prismatic-io/spectral";
import { createSalesOrderOutputSchema } from "../../outputSchemas";
import { getMsBusinessCentralClient } from "../../client";
import { createSalesOrderExamplePayload } from "../../examplePayloads";
import { createSalesOrderInputs } from "../../inputs";
import type { SalesOrder } from "../../types";

export const createSalesOrder = action({
  outputSchema: outputSchema({ type: "actionOutput", schema: createSalesOrderOutputSchema }),
  display: {
    label: "Create Sales Order",
    description: "Creates a sales order object in the Business Central organization.",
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

    const { data } = await client.post<SalesOrder>(`/companies(${companyId})/salesOrders`, payload);

    return { data };
  },
  examplePerform: async () => createSalesOrderExamplePayload,
  inputs: createSalesOrderInputs,
  examplePayload: createSalesOrderExamplePayload,
});
