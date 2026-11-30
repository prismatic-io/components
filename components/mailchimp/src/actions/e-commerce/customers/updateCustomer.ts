import { action, outputSchema } from "@prismatic-io/spectral";
import { updateCustomerOutputSchema } from "../../../outputSchemas";
import { updateCustomerExamplePayload } from "../../../examplePayloads";
import { createClient } from "../../../client";
import { updateCustomerInputs } from "./../../../inputs";

export const updateCustomer = action({
  display: {
    label: "Update Customer",
    description: "Update a specific customer's information",
  },
  examplePayload: updateCustomerExamplePayload,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: updateCustomerOutputSchema,
  }),
  performSafety: "notAllowed",
  perform: async (context, params) => {
    const client = await createClient(params.connection, context.debug.enabled);
    const address = {
      address1: params.address?.address1,
      address2: params.address?.address2,
      city: params.address?.city,
      country_code: params.address?.countryCode,
      postal_code: params.address?.postalCode,
      province_code: params.address?.provinceCode,
      province: params.address?.province,
      country: params.address?.country,
    };
    const hasAddress = Object.values(address).some(
      (value) => value !== undefined,
    );

    const { data } = await client.patch(
      `/ecommerce/stores/${encodeURIComponent(params.storeId)}/customers/${encodeURIComponent(params.customerId)}`,
      {
        opt_in_status: params.optInStatus,
        company: params.company,
        first_name: params.firstName,
        last_name: params.lastName,
        ...(hasAddress && { address }),
      },
    );
    return { data };
  },
  examplePerform: async () => updateCustomerExamplePayload,
  inputs: updateCustomerInputs,
});

export default updateCustomer;
