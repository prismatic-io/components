import { action, outputSchema } from "@prismatic-io/spectral";
import { addCustomerOutputSchema } from "../../../outputSchemas";
import { addCustomerExamplePayload } from "../../../examplePayloads";
import { createClient } from "../../../client";
import { addCustomerInputs } from "./../../../inputs";

export const addCustomer = action({
  display: {
    label: "Add Customer",
    description: "Add a new customer to a store",
  },
  examplePayload: addCustomerExamplePayload,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: addCustomerOutputSchema,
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

    const { data } = await client.post(
      `/ecommerce/stores/${encodeURIComponent(params.storeId)}/customers`,
      {
        id: params.customerId,
        email_address: params.email,
        opt_in_status: params.optInStatus,
        company: params.company,
        first_name: params.firstName,
        last_name: params.lastName,
        ...(hasAddress && { address }),
      },
    );
    return { data };
  },
  examplePerform: async () => addCustomerExamplePayload,
  inputs: addCustomerInputs,
});

export default addCustomer;
