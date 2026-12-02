import { action, outputSchema } from "@prismatic-io/spectral";
import { getCustomerOutputSchema } from "../../outputSchemas";
import { getMsBusinessCentralClient } from "../../client";
import { getCustomerExamplePayload } from "../../examplePayloads";
import { getCustomerInputs } from "../../inputs";
import type { Customer } from "../../types";

export const getCustomer = action({
  outputSchema: outputSchema({ type: "actionOutput", schema: getCustomerOutputSchema }),
  display: {
    label: "Get Customer",
    description:
      "Retrieve the properties and relationships of a customer object in the Business Central organization.",
  },
  performSafety: "safe",
  perform: async (context, { connection, customerId, companyId }) => {
    const client = getMsBusinessCentralClient(connection, context, context.debug.enabled);
    const { data } = await client.get<Customer>(
      `/companies(${companyId})/customers(${customerId})`,
    );

    return { data };
  },
  inputs: getCustomerInputs,
  examplePayload: getCustomerExamplePayload,
});
