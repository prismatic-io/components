import { action } from "@prismatic-io/spectral";
import { getShopifyGraphQlClient } from "../../../client";
import { getCustomerExamplePayload } from "../../../examplePayloads";
import { getCustomerInputs as inputs } from "../../../inputsGql";
import type { Customer } from "../../../types";
import { customerMapper } from "../../../util";
import getCustomerQuery from "../queries/customers/GetCustomer.gql";

export const getCustomerGql = action({
  display: {
    label: "Get Customer",
    description: "Retrieves a customer by ID.",
  },
  performSafety: "safe",
  perform: async (context, { customerIdGql, shopifyConnection }) => {
    const client = getShopifyGraphQlClient(
      shopifyConnection,
      undefined,
      context.debug.enabled,
      context.logger,
    );

    const data: { customer: Customer | null } = await client.request(getCustomerQuery, {
      id: customerIdGql,
    });

    if (!data.customer) {
      throw new Error(`Customer ${customerIdGql} not found.`);
    }

    return {
      data: {
        customer: customerMapper(data.customer),
      },
    };
  },
  inputs,
  examplePayload: getCustomerExamplePayload.restMap,
});
