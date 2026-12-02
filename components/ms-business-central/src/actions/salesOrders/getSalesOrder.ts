import { action, outputSchema } from "@prismatic-io/spectral";
import { getSalesOrderOutputSchema } from "../../outputSchemas";
import { getMsBusinessCentralClient } from "../../client";
import { createSalesOrderExamplePayload } from "../../examplePayloads";
import { getSalesOrderInputs } from "../../inputs";
import type { SalesOrder } from "../../types";

export const getSalesOrder = action({
  outputSchema: outputSchema({ type: "actionOutput", schema: getSalesOrderOutputSchema }),
  display: {
    label: "Get Sales Order",
    description: "Retrieves a sales order object in the Business Central organization.",
  },
  performSafety: "safe",
  perform: async (context, { companyId, connection, salesOrderId }) => {
    const client = getMsBusinessCentralClient(connection, context, context.debug.enabled);

    const { data } = await client.get<SalesOrder>(
      `/companies(${companyId})/salesOrders(${salesOrderId})`,
    );

    return { data };
  },
  inputs: getSalesOrderInputs,
  examplePayload: createSalesOrderExamplePayload,
});
