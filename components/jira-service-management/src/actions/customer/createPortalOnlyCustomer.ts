import { action, outputSchema } from "@prismatic-io/spectral";
import { createClient } from "../../client";
import { createPortalOnlyCustomerExamplePayload } from "../../examplePayloads";
import { createPortalOnlyCustomerInputs } from "../../inputs";
import { createPortalOnlyCustomerOutputSchema } from "../../outputSchemas";

export const createPortalOnlyCustomer = action({
  display: {
    label: "Create Portal-Only Customer",
    description:
      "Creates a portal-only customer account without linking them to a service desk.",
  },
  inputs: createPortalOnlyCustomerInputs,
  outputSchema: outputSchema({
    type: "actionOutput",
    schema: createPortalOnlyCustomerOutputSchema,
  }),
  performSafety: "notAllowed",
  perform: async (context, { connection, customerEmail, customerFullName }) => {
    const { client } = await createClient(
      connection,
      context.debug.enabled,
      true,
    );
    const { data } = await client.post("/customer", {
      email: customerEmail,
      displayName: customerFullName,
    });
    return { data };
  },
  examplePerform: async (_context, { customerEmail, customerFullName }) => ({
    data: {
      ...createPortalOnlyCustomerExamplePayload.data,
      name: customerEmail,
      emailAddress: customerEmail,
      displayName: customerFullName,
    },
  }),
  examplePayload: createPortalOnlyCustomerExamplePayload,
});
